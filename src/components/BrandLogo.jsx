import { Image } from "@/components/ui/image";
import { LOGO_HEIGHT, LOGO_URL, LOGO_WIDTH } from "@/lib/brand";

export default function BrandLogo({ className = "h-16" }) {
  return (
    <Image
      src={LOGO_URL}
      alt="StudyHard"
      originWidth={LOGO_WIDTH}
      originHeight={LOGO_HEIGHT}
      fittingType="fit"
      className={`${className} overflow-hidden rounded-xl`}
    />
  );
}