import { Ingredient } from "./ClientBridge";

export default function FoodBox({
  ingredients,
}: {
  ingredients: Ingredient[];
}) {
  {
    return (
      <section className="w-100 h-100 rounded-3xl flex shadow-md bg-backgroundLight"></section>
    );
  }
}
