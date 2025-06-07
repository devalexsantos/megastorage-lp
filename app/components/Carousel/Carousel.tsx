"use client"
import "./carousel.css"
import React, { useCallback } from 'react'
import { EmblaOptionsType, EmblaCarouselType } from 'embla-carousel'
import {
  PrevButton,
  NextButton,
  usePrevNextButtons
} from './CarouselArrowButtons'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import { Slide1 } from "./Slides/Slide1"
import { Slide2 } from "./Slides/Slide2"


const Carousel: React.FC = () => {
  const OPTIONS: EmblaOptionsType = { loop: true };
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS, [Autoplay()])

  const onNavButtonClick = useCallback((emblaApi: EmblaCarouselType) => {
    const autoplay = emblaApi?.plugins()?.autoplay
    if (!autoplay) return

    const resetOrStop =
      autoplay.options.stopOnInteraction === false
        ? autoplay.reset
        : autoplay.stop

    resetOrStop()
  }, [])

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick
  } = usePrevNextButtons(emblaApi, onNavButtonClick)


  return (
    <section className="embla relative w-full h-[500px]">
      <div className="embla__viewport bg-primary-700" ref={emblaRef}>
        <div className="embla__container">
          <div className="embla__slide w-full min-h-[500px]" key="1">
            <Slide1 />
          </div>
          <div className="embla__slide w-full min-h-[500px]" key="2">
            <Slide2 />
          </div>
        </div>
      </div>

      <div className="embla__controls">
        <div className="absolute left-4 inset-x-0 top-1/2 transform -translate-y-1/2">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
        </div>
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>

      </div>
    </section>
  )
}

export default Carousel
