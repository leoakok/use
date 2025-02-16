import fetch from 'node-fetch';

// Note: Google has deprecated the sitemap ping functionality.
// For Google, submit your sitemap through Google Search Console:
// https://search.google.com/search-console

const SEARCH_ENGINES = [
  {
    name: 'Bing',
    submitUrl: 'https://www.bing.com/ping',
    paramName: 'sitemap',
  },
  {
    name: 'Yandex',
    submitUrl: 'https://webmaster.yandex.com/ping',
    paramName: 'sitemap',
  }
];

const SITEMAPS = [
  '/sitemap.xml',
  '/api/sitemap/blog',
  '/api/sitemap/portfolio',
  '/api/sitemap/services',
];

interface SubmissionResult {
  searchEngine: string;
  sitemap: string;
  success: boolean;
  message: string;
}

async function submitSitemap(searchEngine: typeof SEARCH_ENGINES[0], sitemapUrl: string): Promise<SubmissionResult> {
  const fullUrl = `${process.env.NEXT_PUBLIC_BASE_URL}${sitemapUrl}`;
  const submitUrl = `${searchEngine.submitUrl}?${searchEngine.paramName}=${encodeURIComponent(fullUrl)}`;

  try {
    const response = await fetch(submitUrl);
    if (response.ok) {
      return {
        searchEngine: searchEngine.name,
        sitemap: sitemapUrl,
        success: true,
        message: `Successfully submitted to ${searchEngine.name}`,
      };
    } else {
      return {
        searchEngine: searchEngine.name,
        sitemap: sitemapUrl,
        success: false,
        message: `Failed with status ${response.status}: ${response.statusText}`,
      };
    }
  } catch (error) {
    return {
      searchEngine: searchEngine.name,
      sitemap: sitemapUrl,
      success: false,
      message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
    };
  }
}

async function submitAllSitemaps() {
  console.log('🚀 Starting sitemap submission...\n');
  console.log('ℹ️  Note: Google sitemap ping is deprecated. Please submit your sitemap through Google Search Console.');
  console.log('   https://search.google.com/search-console\n');

  const results: SubmissionResult[] = [];

  for (const searchEngine of SEARCH_ENGINES) {
    console.log(`\n📍 Submitting sitemaps to ${searchEngine.name}...`);
    for (const sitemap of SITEMAPS) {
      const result = await submitSitemap(searchEngine, sitemap);
      results.push(result);
      
      if (result.success) {
        console.log(`✅ ${result.message}`);
      } else {
        console.error(`❌ ${result.message}`);
      }
    }
  }

  // Summary
  console.log('\n📊 Submission Summary:');
  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;
  console.log(`✅ Successfully submitted: ${successful}`);
  console.log(`❌ Failed submissions: ${failed}`);

  // Notify if webhook URL is configured
  const webhookUrl = process.env.SITEMAP_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'sitemap_submission',
          timestamp: new Date().toISOString(),
          results,
          summary: { successful, failed }
        })
      });
      console.log('\n📫 Webhook notification sent successfully');
    } catch (error) {
      console.error('\n❌ Failed to send webhook notification:', error);
    }
  }

  console.log('\n✨ Sitemap submission complete!');

  // Exit with appropriate code
  if (failed > 0) {
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  submitAllSitemaps().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
} 