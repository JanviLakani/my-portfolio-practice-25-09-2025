import React from "react";

function AboutusPractice(props) {
  return (
    // <div className='container mx-auto'>
    //     <div className='text-black border-amber-300' >hello</div>
    //      <h1 className="text-3xl font-bold underline ">Hello world!</h1>

    // </div>

    <div className="container mx-auto">
      {/* <h1 className="text-3xl font-bold underline ">Hello world!</h1>   */}

      {/* <div className="grid grid-cols-12 mt-5">
        <div className="col-span-4 py-10 px-10 border-2 text-pink-600">edd</div>
        <div className="col-span-8 py-10 px-10 border-2 text-blue-600">edd</div>
        <div className="col-span-3 py-10 px-10 border-2 text-pink-600">edd</div>
      </div> */}

      <div className="grid grid-cols-3 gap-2 mt-5 text-center">
        <div className="bg-red-400 py-10 px-20">dswdw</div>
        <div className="bg-pink-400">lpkp</div>
        <div className="bg-yellow-400">sdsdfd</div>
        <div className="bg-green-300 col-span-2 py-17">sdsdsd</div>
      </div>

      <div className="grid grid-cols-3 my-10 space-x-4">
        <div className="bg-purple-400 p-4 row-span-2">ddfdf</div>
        <div className="bg-green-800 p-10">2</div>
        <div className="bg-blue-400 p-10">3</div>
        <div className="bg-red-400 p-10">4</div>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div class="bg-yellow-300 row-span-2 p-4">Tall Box</div>
        <div class="bg-purple-300 p-4">Box 2</div>
        <div class="bg-pink-300 p-4">Box 3</div>
        <div class="bg-indigo-300 p-4">Box 4</div>
      </div>

      <a
        href="#"
        className="py-2 px-4 rounded-2xl bg-black dark:bg-white text-white dark:text-black "
      >
       
        Add to cart
      </a>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div class="bg-pink-300 p-4">1</div>
        <div class="bg-yellow-300 p-4">2</div>
        <div class="bg-purple-300 p-4">3</div>
        <div class="bg-indigo-300 p-4">4</div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-5 gap-4">
        <div className="p-4 bg-pink-200">janvi</div>
        <div className="p-4 bg-pink-200">janvi</div>
        <div className="p-4 bg-pink-200">janvi</div>
        <div className="p-4 bg-pink-200">janvi</div>
      </div>
    </div>
  );
}

export default AboutusPractice;
