import { Children, useCallback, useEffect, useState } from 'react';
import { Button } from '@carbon/react';
import { ChevronLeft, ChevronRight } from '@carbon/icons-react';
import './CarouselSection.scss';

export default function CarouselSection({
  name = 'Carousel',
  autoAdvanceSeconds = 0,
  children,
}) {
  const slides = Children.toArray(children).filter(Boolean);
  const count = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activeIndex >= count) setActiveIndex(0);
  }, [count, activeIndex]);

  const goTo = useCallback(
    (index) => {
      if (count === 0) return;
      setActiveIndex(((index % count) + count) % count);
    },
    [count]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (!autoAdvanceSeconds || autoAdvanceSeconds <= 0 || count <= 1) return;
    const timer = setInterval(goNext, autoAdvanceSeconds * 1000);
    return () => clearInterval(timer);
  }, [autoAdvanceSeconds, count, goNext]);

  if (count === 0) {
    return (
      <div className="builder-carousel builder-carousel--empty">
        <p className="builder-carousel__empty-text">
          {name}: drag hero sections in here to build your carousel.
        </p>
      </div>
    );
  }

  return (
    <div className="builder-carousel" aria-roledescription="carousel" aria-label={name}>
      <div className="builder-carousel__viewport">
        {slides.map((slide, index) => (
          <div
            key={slide.key ?? index}
            className={`builder-carousel__slide${
              index === activeIndex ? ' builder-carousel__slide--active' : ''
            }`}
            aria-hidden={index !== activeIndex}
          >
            {slide}
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="builder-carousel__controls">
          <Button
            kind="ghost"
            size="sm"
            hasIconOnly
            iconDescription="Previous slide"
            renderIcon={ChevronLeft}
            onClick={goPrev}
            className="builder-carousel__arrow"
          />
          <div className="builder-carousel__dots" role="tablist">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Go to slide ${index + 1}`}
                className={`builder-carousel__dot${
                  index === activeIndex ? ' builder-carousel__dot--active' : ''
                }`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <Button
            kind="ghost"
            size="sm"
            hasIconOnly
            iconDescription="Next slide"
            renderIcon={ChevronRight}
            onClick={goNext}
            className="builder-carousel__arrow"
          />
        </div>
      )}
    </div>
  );
}
