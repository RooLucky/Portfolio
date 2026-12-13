import Image from "next/image";

/**
 * Photo inside a wobbly "bubble" outline.
 * The bubble shape rotates clockwise and morphs; the photo is counter-rotated
 * at the same speed, so it stays perfectly still inside the moving shape.
 */
export function ProfileBubble() {
  return (
    <div className="relative size-64 sm:size-72 shrink-0">
      <div className="bubble-spin absolute inset-0 overflow-hidden border-2 border-foreground/60 bg-[#fdf2f6]">
        <div className="bubble-counter absolute -inset-[11%]">
          <Image
            src="/images/myown.jpg"
            alt="Portrait of Alro John"
            fill
            priority
            sizes="(min-width: 640px) 340px, 340px"
            className="-translate-x-[4%] object-cover"
          />
        </div>
      </div>
    </div>
  );
}
