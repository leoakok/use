import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
interface CardProps {
  children?: React.ReactNode;
  title?: string;
  description?: string;
  link?: string;
  linkText?: string;
  id: number;
  slug?: string;
  image?: {
    url: string;
    thumbnails?: {
      large: {
        url: string;
      };
      small: {
        url: string;
      };
    };
  };

  className?: string;
  articleClassName?: string;
  imageClassName?: string;
  contentClassName?: string;
  details?: string[];
  titleClassName?: string;
  descriptionClassName?: string;
  detailsClassName?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export function Card({
  children,
  title,
  description,
  details,
  link,
  linkText,
  id,
  slug,
  image,
  articleClassName = "",
  imageClassName = "",
  contentClassName = "",
  titleClassName = "",
  detailsClassName = "",
  descriptionClassName = "",
  imageWidth = 64,
  imageHeight = 64,
  className = "",
}: CardProps) {
  return (
    <>
      <article className="group">
        <Link
          prefetch={true}
          key={id}
          href={`/services/${slug}`}
          className={`${className}`}
        >
          <div className={`${articleClassName}`}>
            {image && (
              <Image
                src={image?.thumbnails?.large?.url || image?.url}
                alt={title || ""}
                className={`${imageClassName}`}
                width={imageWidth}
                height={imageHeight}
                placeholder="blur"
                blurDataURL={image?.thumbnails?.small?.url}
                priority={id < 2}
              />
            )}
            {title && (
              <div className={`${contentClassName}`}>
                {details && (
                  <div className={`${detailsClassName}`}>
                    {details.map((detail, index) => (
                      <>
                        <span key={`${detail}-${index}`}>{detail}</span>
                        {index < details.length - 1 && (
                          <span
                            key={`${detail}-${index + 1}`}
                            className="text-dark-300 dark:text-gray-700"
                          >
                            •
                          </span>
                        )}
                      </>
                    ))}
                  </div>
                )}
                {title && <h2 className={`${titleClassName}`}>{title}</h2>}
                {description && (
                  <p className={`${descriptionClassName}`}>{description}</p>
                )}
              </div>
            )}
            {link && (
              <div className="flex items-center text-sm text-dark-500 dark:text-gray-400 md:opacity-0 md:group-hover:opacity-100 transition-opacity whitespace-nowrap">
                <span className="mr-2">{linkText}</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            )}
          </div>
          {children && children}
        </Link>
      </article>
    </>
  );
}
