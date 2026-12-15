import { HotelChoiceProvider } from "@/components/tour/HotelChoice";

// Shared by a tour and its hotel pages, so the chosen hotels are kept while moving between them.
export default function TourLayout({ children }: { children: React.ReactNode }) {
  return <HotelChoiceProvider>{children}</HotelChoiceProvider>;
}
