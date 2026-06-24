import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Blocks } from '@builder.io/sdk-react';
import { ChevronLeft, ChevronRight } from '@carbon/icons-react';
import './Carousel.scss';

export default function Carousel({
  name = 'Hero Carousel',
  autoAdvanceInterval = 5,
  slides = [],
  builderBlock,
  context,
  registeredComponents,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef(null);
  const slideCount = slides.length;

  const goTo = useCallback((index) => {
    setCurrentIndex(((index % slideCount) + slideCount) % slideCount);
  }, [slideCount]);

  const goNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const goPrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  useEffect(() => {
    if (autoAdvanceInterval <= 0 || slideCount <= 1) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(goNext, autoAdvanceInterval * 1000);
    return () => clearInterval(timerRef.current);
  }, [autoAdvanceInterval, slideCount, goNext]);

  const isEmpty = slideCount === 0;

  const renderSlideContent = (slide, index) => {
    // When running inside Builder CMS, slide.content is an array of BuilderBlock objects
    if (Array.isArray(slide.content)) {
      return (
        <Blocks
          blocks={slide.content}
          parent={builderBlock?.id}
          path={`component.options.slides.${index}.content`}
          context={context}
          registeredComponents={registeredComponents}
        />
      );
    }
    // Fallback for Storybook / non-Builder usage where content is a ReactNode
    return slide.content;
  };

  return (
    <div className="carousel" aria-label={name} aria-roledescription="carousel">
      <div className="carousel__viewport">
        {isEmpty ? (
          <div className="carousel__empty-slot">
            <p className="carousel__empty-label">
              Drag hero sections here in the Builder CMS editor
            </p>
          </div>
        ) : (
          slides.map((slide, index) => {
            const isActive = index === currentIndex;
            return (
              <div
                key={index}
                className={`carousel__slide${isActive ? ' carousel__slide--active' : ''}`}
                aria-hidden={!isActive}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${slideCount}`}
              >
                {renderSlideContent(slide, index)}
              </div>
            );
          })
        )}
      </div>

      {!isEmpty && (
        <div className="carousel__controls">
          <button
            className="carousel__arrow"
            onClick={goPrev}
            aria-label="Previous slide"
            disabled={slideCount <= 1}
          >
            <ChevronLeft size={24} />
          </button>

          <div className="carousel__dots" role="tablist" aria-label="Slide navigation">
            {slides.map((_, index) => (
              <button
                key={index}
                role="tab"
                className={`carousel__dot${index === currentIndex ? ' carousel__dot--active' : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-selected={index === currentIndex}
              />
            ))}
          </div>

          <button
            className="carousel__arrow"
            onClick={goNext}
            aria-label="Next slide"
            disabled={slideCount <= 1}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
