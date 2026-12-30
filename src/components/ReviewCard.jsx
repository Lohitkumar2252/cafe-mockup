import React from 'react'

const ReviewCard = ({ review }) => {
  return (
      <div
            key={review.name}
            className="flex flex-col rounded-3xl border border-stone-200 bg-white p-7 sm:p-8"
          >
            <p className="mb-5 tracking-[0.2em] text-[#c45e52]">★ ★ ★ ★ ★</p>
            <span className="mb-3 font-serif text-xl">“</span>
            <p className="flex-1 leading-7 text-stone-600">{review.text}</p>
            <div className="mt-7 border-t border-stone-100 pt-5">
              <p className="font-medium">{review.name}</p>
              <p className="mt-1 text-sm text-stone-500">{review.detail}</p>
            </div>
          </div>
  )
}

export default ReviewCard
