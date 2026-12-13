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
        <div className="bubble-counter absolute -inset-[20%]">
          <Image
            src="/images/6x6.jpg"
            alt="Portrait of Alro John"
            fill
            priority
            sizes="(min-width: 640px) 400px, 340px"
            className="object-cover object-[50%_40%]"
          />
        </div>
      </div>
    </div>
  );
}
