import { Link } from "react-router";
import { dishes, testimonials } from "../menu";
import MenuCard from "./MenuCard.jsx";
import ReviewCard from "./ReviewCard.jsx";

const foodImages = {
  one: "/img1.svg",
  two: "/img2.svg",
  three: "/img3.svg",
  four: "/img4.svg",
};
const popularDishes = dishes.filter((d) => d.popular === true);
const newDishes = dishes.filter((d) => d.isNew === true);
export default function HeroSection() {
  return (
    <main>
      <section className="hero h-[80vh] lg:h-[90vh] max-h-[50rem]">
        <div className="container  relative h-full flex items-end">
          <span className="absolute top-5  left-1/2 transform -translate-x-1/2 text-6xl lg:text-9xl md:text-8xl font-bold text-[#E08F30] hero-title">
            Coffee
          </span>
          <span className="absolute left-2 xl:left-50 md:left-10 top-20 lg:top-50 md:top-30  text-6xl lg:text-9xl md:text-8xl font-bold text-[#E08F30] hero-title">
            Made
          </span>
          <span className="absolute right-2 xl:right-40 md:right-10 top-20 lg:top-50 md:top-30   text-6xl lg:text-9xl md:text-8xl font-bold text-[#E08F30] hero-title">
            Right
          </span>
          <div className="centerImg absolute top-55 xl:top-70 md:top-60 left-1/2 transform -translate-x-1/2 -translate-y-1/2  w-75 md:w-[25rem]  lg:w-[30rem] xl:w-[35rem]  overflow-hidden ">
            <img
              src="/coffeeImgHero.png"
              alt="coffee"
              className=" w-full h-full object-cover"
            />
          </div>
          <div className="w-full flex flex-col sm:flex-row justify-between items-end gap-2 px-4 sm:py-8 pt-8 sm:px-8 lg:px-14">
            <h3 className="xl:text-5xl md:text-4xl text-3xl font-bold text-[#202020] hero-title sm:w-[60rem] lg:w-[50rem] ">
              Your corner of calm, one cup at a time.
            </h3>
            <p className="xl:text-lg md:text-sm text-xs text-[#202020] hero-text">
              Slow Pour is a neighborhood cafe in Bhubaneswar, serving freshly
              brewed coffee and homemade bakes since 1990
            </p>
          </div>
        </div>
      </section>
     

      {/* about section */}
      <section id="about" className=" bg-[#733813] ">
        <div className="container py-12  grid grid-cols-1 md:grid-cols-2 gap-4 px-4 sm:px-8 lg:px-14">
          <div className="w-full px-6 pt-8 md:pt-0  flex flex-col justify-center">
            <h1 className="mb-3 hero-title text-[32px] font-medium leading-[1.3] text-[#eeeeee] md:text-[44px] sm:w-[80%]">
              Where Every Cup Feels Like Home
            </h1>
            <p className="mb-7  hero-text text-lg font-extralight leading-normal text-[#c3c2c2] md:text-xl capitalize">
              Come in, sit down, and enjoy a cup made just for you.
            </p>
            <Link
              to="/about"
              className="inline-block text-[#F6EFE3] font-['Inter'] text-lg hover:underline transition duration-200 hover:-translate-y-0.5"
            >
              More About Us
            </Link>
          </div>

          {/* Right: image */}
          <div className="w-full min-w-0 h-56 sm:h-72 lg:h-80 overflow-hidden rounded-3xl">
            <img
              src="/aboutCardImg.jpg"
              alt="Cafe"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
      {/* new dishes section */}
      <section id="menu" className=" bg-[#F6EFE3] ">
        <div className="container py-12  grid grid-cols-1 md:grid-cols-2 gap-4 px-4 sm:px-8 lg:px-14">
          {/* left: image */}
          {/* <div className="w-full min-w-0 h-56 sm:h-72 lg:h-80 overflow-hidden rounded-3xl">
            <img
              src="/newlyAddedCardImg.jpg"
              alt="Cafe"
              className="w-full h-full object-cover"
            />
          </div> */}<div className="mx-auto grid h-fit w-full max-w-[540px] grid-cols-[0.72fr_1fr] gap-2 sm:gap-3">
            {/* Left Image Column */}
            <div className="flex min-h-0 flex-col gap-2 sm:gap-3">
              <div className="h-[38.5%] min-h-0 overflow-hidden rounded-[28px]">
                <img
                  src={foodImages.one}
                  alt="Freshly prepared cafe food and coffee"
                  className=" w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="min-h-0 flex-1 overflow-hidden rounded-[28px]">
                <img
                  src={foodImages.three}
                  alt="Chocolate milkshake"
                  className=" w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            {/* Right Image Column */}
            <div className="flex min-h-0 flex-col gap-2 sm:gap-3 ">
              <div className="h-fit min-h-0 overflow-hidden rounded-[28px]">
                <img
                  src={foodImages.two}
                  alt="Creamy pasta served at the cafe"
                  className="w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="min-h-0 h-fit flex-1 overflow-hidden rounded-[28px]">
                <img
                  src={foodImages.four}
                  alt="Seasoned crispy french fries"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* right: content*/}
          <div className="w-full px-6 pt-8 md:pt-0 flex flex-col justify-center ">
            <p className="hero-title text-[#FF6663] text-lg font-semibold">
              Newly Added
            </p>
            <h1 className="mb-3 hero-title text-[32px] font-medium leading-[1.3] text-black md:text-[44px] sm:w-[80%]">
              Fresh from the kitchen
            </h1>
            <p className="mb-7  hero-text text-lg font-extralight leading-normal text-[#545454] md:text-xl ">
              few new dishes to the menu, each made fresh and crafted to go
              perfectly with your coffee.
            </p>
            <Link
              to="/menu"
              className="inline-block text-[#733813] font-['Inter'] text-lg hover:underline transition duration-200 hover:-translate-y-0.5"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>
      {/* best sellers section */}
      <section className="bg-[#733813]">
        <div className="container  px-4 py-14 sm:px-8 lg:px-14     .">
          <h3 className="hero-title text-2xl text-left text-[#F6EFE3] ">
            Best Sellers
          </h3>

          <div className="cardscontainer grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-8">
            {popularDishes.slice(0, 3).map((dish, index) => (
              <MenuCard dish={dish} key={index} />
            ))}
          </div>
        </div>
      </section>

      {/* reviews section */}
      <section className="py-10 bg-[#F6EFE3] ">
        <div className="container p-3">
          <div className="flex items-center justify-between px-2 sm:px-10">
            <h3 className="hero-title text-base sm:text-2xl font-semibold text-left text-[#FF6663]">
              The Experience Speaks
            </h3>
            <Link
              to="/reviews"
              className="text-[#733813] font-['Inter'] text-sm sm:text-lg hover:underline transition duration-200 hover:-translate-y-0.5"
            >
              View All Reviews
            </Link>
          </div>
          <div className="cardscontainer grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-8">
            {testimonials.slice(0, 3).map((review, index) => (
              <ReviewCard key={index} review={review} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#F8F7ED] ">
        <div className="container bg-[url(/contactCardImg.jpg)] bg-no-repeat bg-cover bg-center px-4 py-10 md:px-8">
          <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-center gap-5 rounded-[60px] backdrop-blur-xs border bg-[#0c0c0c46] border-[#898787] px-6 py-16 text-center md:rounded-[80px] md:py-20">
            <h2 className="hero-title text-[28px] font-light leading-tight text-white md:text-[36px]">
              Save a Seat for You
            </h2>

            <Link
              to="/reservations"
              className="rounded-full  bg-[#B77900] px-7 py-3 text-base  font-semibold text-white transition duration-200 hover:bg-[#966200] hover:shadow-md"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
