"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const nutritionData = [
  { label: "Calories", value: "10" },
  { label: "Total Fat", value: "0g", indent: false },
  { label: "Total Carbohydrate", value: "2g", indent: false },
  { label: "Total Sugars", value: "0g", indent: true },
  { label: "Includes 0g Added Sugars", value: "", indent: true },
  { label: "Protein", value: "0g", indent: false },
  { label: "Sodium", value: "50mg" },
  { label: "Potassium", value: "350mg" },
  { label: "Magnesium", value: "60mg" },
];

const drinkVariants = [
  {
    id: 1,
    name: "Blueberry",
    image:
      "https://eooummyapmrjtpphvdek.supabase.co/storage/v1/object/public/shop%20now/ChatGPT%20Image%20Feb%203,%202026,%2004_26_05%20AM.png",
  },
  {
    id: 2,
    name: "Cherry",
    image:
      "https://eooummyapmrjtpphvdek.supabase.co/storage/v1/object/public/shop%20now/ChatGPT%20Image%20Feb%203,%202026,%2004_24_44%20AM.png",
  },
  {
    id: 3,
    name: "Lemon",
    image:
      "https://eooummyapmrjtpphvdek.supabase.co/storage/v1/object/public/shop%20now/ChatGPT%20Image%20Feb%203,%202026,%2004_22_59%20AM.png",
  },
];

export default function NutritionSection() {
  const [currentDrinkIndex, setCurrentDrinkIndex] = useState(0);
  const currentDrink = drinkVariants[currentDrinkIndex];

  const handlePrevDrink = () => {
    setCurrentDrinkIndex((prev) =>
      prev === 0 ? drinkVariants.length - 1 : prev - 1
    );
  };

  const handleNextDrink = () => {
    setCurrentDrinkIndex((prev) =>
      prev === drinkVariants.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="nutrition" className="bg-background">
      <div className="container mx-auto flex flex-col items-center gap-12">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold sm:text-4xl md:text-5xl">
            Just the Facts
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-xl">
            Simple, effective, and nothing to hide.
          </p>
        </div>

        <div className="grid w-full max-w-5xl grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Nutrition Facts */}
          <Card className="border-2 border-foreground">
            <CardHeader>
              <CardTitle className="text-3xl font-bold">
                Nutrition Facts
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Serving Size 1 can (12 fl oz)
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <Separator className="my-2 border-t-4 border-foreground" />
              <div className="flex justify-between text-2xl font-bold">
                <span>Calories</span>
                <span>10</span>
              </div>
              <Separator className="my-2 border-t-2 border-foreground" />
              {nutritionData.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between">
                    <span className={item.indent ? "pl-4" : "font-bold"}>
                      {item.label} {item.value}
                    </span>
                  </div>
                  <Separator className="my-1" />
                </div>
              ))}
              <Separator className="my-2 border-t-2 border-foreground" />
              <p className="text-xs text-muted-foreground">
                * Percent Daily Values are based on a 2,000 calorie diet.
              </p>
            </CardContent>
          </Card>

          {/* Buy Card */}
          <Card className="border-2 border-foreground">
            <CardContent className="p-6">
              {/* Image */}
              <div className="relative mb-6 h-[300px] w-full rounded-lg border bg-black">
                <Image
                  src={currentDrink.image}
                  alt={currentDrink.name}
                  fill
                  className="object-contain object-center scale-[1] "
                />

                {/* Arrows */}
                <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={handlePrevDrink}
                    className="rounded-full bg-background/80"
                  >
                    <ChevronLeft />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={handleNextDrink}
                    className="rounded-full bg-background/80"
                  >
                    <ChevronRight />
                  </Button>
                </div>
              </div>

              {/* Info */}
              <h3 className="text-2xl font-bold">{currentDrink.name}</h3>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold">₹80</span>
                <span className="text-sm text-muted-foreground">per can</span>
              </div>

              <Button size="lg" className="mt-6 w-full">
                Buy Now
              </Button>

              {/* Dots */}
              <div className="mt-4 flex justify-center gap-2">
                {drinkVariants.map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 w-2 rounded-full ${
                      i === currentDrinkIndex
                        ? "bg-foreground"
                        : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
