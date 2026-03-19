import { createContext, useContext, useState } from "react";

interface CategoryContextType {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

const CategoryContext = createContext<CategoryContextType>({
  activeCategory: "সব",
  setActiveCategory: () => {},
});

export function CategoryProvider({ children }: { children: React.ReactNode }) {
  const [activeCategory, setActiveCategory] = useState("সব");
  return (
    <CategoryContext.Provider value={{ activeCategory, setActiveCategory }}>
      {children}
    </CategoryContext.Provider>
  );
}

export function useCategory() {
  return useContext(CategoryContext);
}
