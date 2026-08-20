import { BrandLoader } from "@/components/layout/BrandLoader";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#100e0b]">
      <BrandLoader />
    </div>
  );
}