"use client";
import { useState } from "react";

import IngContainer from "./IngContainer";
import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";
import IngIcon from "./IngIcon";

export type Ingredient = {
  url: string;
  color: string;
  id: string;
  location: "shelf" | "box";
};
const initialIngredients: Ingredient[] = [
  {
    id: "mashrom",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_i5h46zi5h46zi5h4.png",
    color: "#ffdadb",
  },
  {
    id: "kaho",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/kaho.png",
    color: "#E0E2DD",
  },
  {
    id: "egg",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_e2wqkae2wqkae2wq%20(1).png",
    color: "#e9daff",
  },
  {
    id: "gosht",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_d4my8qd4my8qd4my.png",
    color: "#ffecbc",
  },

  {
    id: "sosis",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_6b365i6b365i6b36.png",
    color: "#B7E5E3",
  },
  {
    id: "sabzi",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_hoev1ihoev1ihoev.png",
    color: "#ffecbc",
  },

  {
    id: "shir",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_js81pljs81pljs81.png",
    color: "#EFBDE8",
  },
  {
    id: "panir",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_bzwlgfbzwlgfbzwl.png",
    color: "#DFEAAB",
  },

  {
    id: "nokhod",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_hdk4ixhdk4ixhdk4.png",
    color: "#EAB5AD",
  },
  {
    id: "sibZamini",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_2l44522l44522l44.png",
    color: "#C2E9C0",
  },
  {
    id: "havij",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_6jdx8a6jdx8a6jdx.png",
    color: "#ffdadb",
  },
  {
    id: "piaz",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_k1dp2wk1dp2wk1dp.png",
    color: "#E0E2DD",
  },
  {
    id: "goje",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_h6eg3nh6eg3nh6eg.png",
    color: "#FAE8A9",
  },
  {
    id: "reshte",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_68x09668x09668x0.png",
    color: "#E0E2DD",
  },
  {
    id: "morgh",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_ngnq9pngnq9pngnq.png",
    color: "#B7E5E3",
  },
  {
    id: "sir",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_25awr325awr325aw.png",
    color: "#DFEAAB",
  },
  {
    id: "bademjan",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_rh8htarh8htarh8h.png",
    color: "#FBE1A8",
  },
  {
    id: "limo",
    location: "shelf",
    url: "https://hczxryeswjqlhpmrtsdp.supabase.co/storage/v1/object/public/pics/ingredients/Gemini_Generated_Image_wap0ikwap0ikwap0.png",
    color: "#EFBDE8",
  },
];

export default function ClientBridge() {
  const [ings, setIngs] = useState<{
    shelf: Ingredient[];
    box: Ingredient[];
  }>({
    shelf: initialIngredients,
    box: [],
  });

  console.log(ings);

  return (
    <DragDropProvider
      onDragOver={(event) => {
        setIngs((items) => {
          const updated = move(items, event);

          if (updated.box.length > 3) {
            return items; // اجازه اضافه شدن نده
          }

          return updated;
        });
      }}
    >
      <div className=" flex gap-7">
        {Object.entries(ings).map(([column, ings]) => (
          <IngContainer key={column} id={column}>
            {ings.map((ing, index) => (
              <IngIcon
                color={ing.color}
                url={ing.url}
                key={ing.id}
                id={ing.id}
                index={index}
                column={column}
              />
            ))}
          </IngContainer>
        ))}
      </div>
    </DragDropProvider>
  );
}
