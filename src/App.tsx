import { useState } from "react";

function App() {
  const allItems = [
    {
      id: 1,
      title: "buttermilk pancakes",
      price: "15.99",
      description:
        "I'm baby woke mlkshk wolf bitters live-edge blue bottle, hammock freegan copper mug whatever cold-pressed",
      adressImage: `/image/item-1.jpeg`,
      type: "Breakfast",
    },
    {
      id: 2,
      title: "diner double",
      price: "13.99",
      description:
        "vaporware iPhone mumblecore selvage raw denim slow-carb leggings gochujang helvetica man braid jianbing. Marfa thundercats",
      adressImage: `/image/item-2.jpeg`,
      type: "Lunch",
    },
    {
      id: 3,
      title: "godzilla milkshake",
      price: "6.99",
      description:
        "ombucha chillwave fanny pack 3 wolf moon street art photo booth before they sold out organic viral.",
      adressImage: `/image/item-3.jpeg`,
      type: "Shakes",
    },
    {
      id: 4,
      title: "country delight",
      price: "20.99",
      description:
        "Shabby chic keffiyeh neutra snackwave pork belly shoreditch. Prism austin mlkshk truffaut,",
      adressImage:`/image/item-4.jpeg`,
      type: "Breakfast",
    },
    {
      id: 5,
      title: "egg attack",
      price: "22.99",
      description:
        "franzen vegan pabst bicycle rights kickstarter pinterest meditation farm-to-table 90's pop-up",
      adressImage: `/image/item-5.jpeg`,
      type: "Lunch",
    },
    {
      id: 6,
      title: "oreo dream",
      price: "18.99",
      description:
        "Portland chicharrones ethical edison bulb, palo santo craft beer chia heirloom iPhone everyday",
      adressImage: `/image/item-6.jpeg`,
      type: "Shakes",
    },
    {
      id: 7,
      title: "bacon overflow",
      price: "8.99",
      description:
        "carry jianbing normcore freegan. Viral single-origin coffee live-edge, pork belly cloud bread iceland put a bird",
      adressImage: `/image/item-7.jpeg`,
      type: "Breakfast",
    },
    {
      id: 8,
      title: "american classic",
      price: "12.99",
      description:
        "on it tumblr kickstarter thundercats migas everyday carry squid palo santo leggings. Food truck truffaut",
      adressImage: `/image/item-8.jpeg`,
      type: "Lunch",
    },
    {
      id: 9,
      title: "quarantine buddy",
      price: "16.99",
      description:
        "skateboard fam synth authentic semiotics. Live-edge lyft af, edison bulb yuccie crucifix microdosing.",
      adressImage: `/image/item-9.jpeg`,
      type: "Shakes",
    },
    {
      id: 10,
      title: "bison steak",
      price: "22.99",
      description:
        "skateboard fam synth authentic semiotics. Live-edge lyft af, edison bulb yuccie crucifix microdosing.",
      adressImage: `/image/item-10.jpeg`,
      type: "Dinner",
    },
  ];

  const [items, setItems] = useState(allItems);
  const [activeBtn, setActiveBtn] = useState("All");
  const buttons = ["All", "Breakfast", "Lunch", "Shakes", "Dinner"];

  return (
    <>
      <div className="flex flex-col p-20 items-center">
        <h1 className="text-[40px] text-[#102a42] font-bold ">Our Menu</h1>
        <div className="text-center text-[#c59d5f] font-black -mt-2">
          _________
        </div>
        <div className="flex items-center p-20 gap-4">
          {["All", "Breakfast", "Lunch", "Shakes", "Dinner"].map((btn) => (
            <button
              key={btn}
              onClick={() => {
                if (btn === "All") {
                  setItems(allItems);
                } else {
                  const filtered = allItems.filter((item) => item.type === btn);
                  setItems(filtered);
                }
                setActiveBtn(btn);
              }}
              className={`border-t-2 border-l-2 border-r-2 border-b-2 border-r-black border-b-black rounded-lg cursor-pointer text-base px-3 py-1.5 transition-all
        ${
          activeBtn === btn
            ? "bg-[#c59d5f] text-white border-t-[#c59d5f] border-l-[#c59d5f]"
            : "bg-transparent text-[#c59d5f] border-t-[#c59d5f] border-l-[#c59d5f]"
        }`}
            >
              {btn}
            </button>
          ))}
        </div>
        <ul className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-2">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 items-start">
              <img
                src={item.adressImage}
                alt={item.title}
                className="
                  w-[120px] h-[100px]             
                  md:w-[225px] md:h-[175px]        
                  object-cover rounded-md
                  border-2 md:border-4 border-[#c59d5f]
                  
        "
              />
              <div className="flex-1">
                <div className="flex justify-between items-center border-b border-gray-300 pb-2  ">
                  <h4 className="font-semibold text-base capitalize tracking-[1px] mt-2">
                    {item.title}
                  </h4>
                  <h4 className="text-[#c59d5f] font-semibold text-[13px] ">
                    ${item.price}
                  </h4>
                </div>
                <p className="text-[#617d98] text-base mt-3 ">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
