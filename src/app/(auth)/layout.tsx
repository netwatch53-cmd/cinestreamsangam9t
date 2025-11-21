import Image from "next/image";
import { getImage, getHint } from "@/lib/data";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="absolute inset-0 -z-10">
        <Image
          src={getImage('banner-1')}
          alt="Cinematic background"
          fill
          className="object-cover"
          data-ai-hint={getHint('banner-1')}
        />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      </div>
      <div className="w-full max-w-md">
        {children}
      </div>
    </div>
  );
}
