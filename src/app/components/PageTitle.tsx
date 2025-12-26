import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';

interface PageTitleProps {
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  layout?: 'layout1' | 'layout2' | 'layout4' | 'layout5' | 'layout6';
  bgOverlay?: boolean;
  textCenter?: boolean;
  breadcrumb?: Array<{ label: string; href?: string }>;
  breadcrumbCenter?: boolean;
  buttons?: Array<{ text: string; href: string; variant?: 'primary' | 'secondary' | 'white'; outlined?: boolean }>;
  icon?: string;
  scrollDown?: boolean;
  customContent?: ReactNode;
  titleClassName?: string;
  breadcrumbClassName?: string;
  rating?: { score: string; label: string; reviews: string };
  ratingButton?: { text: string; href: string; variant?: 'primary' | 'secondary' | 'white' };
}

export default function PageTitle({
  title,
  subtitle,
  description,
  image,
  layout = 'layout1',
  bgOverlay = false,
  textCenter = false,
  breadcrumb,
  breadcrumbCenter = false,
  buttons,
  icon,
  scrollDown = false,
  customContent,
  titleClassName = '',
  breadcrumbClassName = '',
  rating,
  ratingButton
}: PageTitleProps) {
  const layoutClass = `page-title-layout${layout.replace('layout', '')}`;
  const sectionClasses = `page-title ${layoutClass}${bgOverlay ? ' bg-overlay' : ''}${textCenter ? ' text-center' : ''}`;

  return (
    <section className={sectionClasses}>
      <div className="bg-img">
        <Image src={image} alt="background" width={1920} height={600} quality={100} priority />
      </div>
      <div className="container">
        <div className="row">
          {customContent || (
            <>
              {layout === 'layout1' && (
                <div className="col-sm-12 col-md-12 col-lg-12 col-xl-5">
                  {subtitle && <span className="pagetitle__subheading">{subtitle}</span>}
                  <h1 className="pagetitle__heading">{title}</h1>
                  {description && <p className="pagetitle__desc">{description}</p>}
                  {buttons && buttons.length > 0 && (
                    <div className="d-flex flex-wrap align-items-center">
                      {buttons.map((button, index) => (
                        <Link
                          key={index}
                          href={button.href}
                          className={`btn btn__${button.variant || 'primary'} ${button.outlined ? 'btn__outlined' : ''} btn__rounded ${index > 0 ? 'mr-30' : ''}`}
                        >
                          <span>{button.text}</span>
                          <i className="icon-arrow-right"></i>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {layout === 'layout2' && (
                <div className="col-sm-12 col-md-12 col-lg-12 col-xl-8 offset-xl-2">
                  {icon && (
                    <div className="pagetitle__icon">
                      <i className={icon}></i>
                    </div>
                  )}
                  <h1 className="pagetitle__heading">{title}</h1>
                  {description && <p className={`pagetitle__desc ${scrollDown ? 'mb-30' : ''}`}>{description}</p>}
                  {scrollDown && (
                    <a href="#content" className="scroll-down"><i className="fas fa-long-arrow-alt-down"></i></a>
                  )}
                  {buttons && buttons.length > 0 && (
                    <div className="d-flex flex-wrap align-items-center">
                      {buttons.map((button, index) => (
                        <Link
                          key={index}
                          href={button.href}
                          className={`btn btn__${button.variant || 'primary'} ${button.outlined ? 'btn__outlined' : ''} btn__rounded`}
                        >
                          <span>{button.text}</span>
                          <i className="icon-arrow-right"></i>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {layout === 'layout4' && (
                <div className="col-sm-12 col-md-12 col-lg-12 col-xl-6 offset-xl-3">
                  <h1 className="pagetitle__heading">{title}</h1>
                  {description && <p className="pagetitle__desc">{description}</p>}
                  {buttons && buttons.length > 0 && (
                    <div className="d-flex flex-wrap align-items-center justify-content-center">
                      {buttons.map((button, index) => (
                        <Link
                          key={index}
                          href={button.href}
                          className={`btn btn__${button.variant || 'primary'} ${button.outlined ? 'btn__outlined' : ''} btn__rounded`}
                        >
                          <span>{button.text}</span>
                          <i className="icon-arrow-right"></i>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {(layout === 'layout5' || layout === 'layout6') && (
                <div className={`col-12 ${layout === 'layout5' && breadcrumb && !breadcrumbCenter ? 'd-flex justify-content-between flex-wrap align-items-center' : ''}`}>
                  {layout === 'layout6' && (
                    <div className="d-flex flex-wrap justify-content-end align-items-center">
                      {rating && (
                        <div className="testimonials__rating mr-30">
                          <div className="testimonials__rating-inner d-flex align-items-center">
                            <span className="total__rate">{rating.score}</span>
                            <div>
                              <span className="overall__rate">{rating.label}</span>
                              <span>, based on {rating.reviews} reviews.</span>
                            </div>
                          </div>
                        </div>
                      )}
                      {ratingButton && (
                        <Link href={ratingButton.href} className={`btn btn__${ratingButton.variant || 'white'} btn__rounded`}>
                          {ratingButton.text}
                        </Link>
                      )}
                    </div>
                  )}
                  <h1 className={`pagetitle__heading ${titleClassName}`}>{title}</h1>
                  {breadcrumb && (
                    <nav>
                      <ol className={`breadcrumb ${breadcrumbCenter ? 'justify-content-center' : ''} ${breadcrumbClassName || 'mb-0'}`}>
                        {breadcrumb.map((item, index) => (
                          <li
                            key={index}
                            className={`breadcrumb-item ${index === breadcrumb.length - 1 ? 'active' : ''}`}
                            aria-current={index === breadcrumb.length - 1 ? 'page' : undefined}
                          >
                            {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
                          </li>
                        ))}
                      </ol>
                    </nav>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

