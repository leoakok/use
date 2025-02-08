import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Service } from "@/lib/airtable";

interface ServicesListProps {
  services: Service[];
}

function ServicesSkeleton() {
  return (
    <div className="grid gap-16">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="grid md:grid-cols-[1fr,2fr] gap-16 items-start">
          <div className="space-y-6">
            {/* Icon Skeleton */}
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-800 animate-pulse" />

            <div>
              {/* Title Skeleton */}
              <div className="h-8 w-48 bg-dark-100 dark:bg-dark-800 rounded animate-pulse mb-2" />
              {/* Description Skeleton */}
              <div className="space-y-2">
                <div className="h-4 w-full bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
                <div className="h-4 w-3/4 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
              </div>
            </div>
          </div>
          {/* Image Skeleton */}
          <div className="aspect-[4/3] rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-800 animate-pulse" />
        </div>
      ))}
    </div>
  );
}

export default function ServicesList({ services }: ServicesListProps) {
  return (
    <>
      {services.length > 0 ? (
        <div className="grid gap-16">
          {services.map((service, index) => (
            <Link
              prefetch={true}
              key={service.id}
              href={`/services/${service.slug}`}
              className="group"
            >
              <article className="grid md:grid-cols-[1fr,2fr] gap-16 items-start">
                <div className="space-y-6">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-100">
                    <Image
                      src={
                        service.icon
                          ? service.icon?.thumbnails?.large?.url || service.icon?.url
                          : "https://placehold.co/64x64"
                      }
                      alt={service.title}
                      className="w-full h-full object-cover"
                      width={64}
                      height={64}
                      placeholder="blur"
                      blurDataURL={
                        service.icon
                          ? service.icon?.thumbnails?.small?.url
                          : "https://placehold.co/64x64"
                      }
                      priority={index < 2}
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-medium mb-2">
                      {service.title}
                    </h2>
                    <p className="text-dark-600 dark:text-gray-400 mb-4">
                      {service.description}
                    </p>
                    <div className="flex items-center text-sm text-dark-500 dark:text-gray-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors">
                      <span className="mr-2">Learn More</span>
                      <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-100">
                  {service.coverImage && (
                    <Image
                      src={service.coverImage?.thumbnails?.large?.url || service.coverImage?.url}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      width={800}
                      height={600}
                      placeholder="blur"
                      blurDataURL={service.coverImage?.thumbnails?.small?.url}
                      loading={index < 2 ? "eager" : "lazy"}
                    />
                  )}
                </div>
              </article>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center text-dark-600 dark:text-gray-400">
          No services found
        </div>
      )}
    </>
  );
}

export { ServicesSkeleton };
