import Image from "next/image";

/**
 * The Profile Picture component props.
 */
export type ProfilePictureProps = {
  size?: number;
  className?: string;
};

/**
 * The Profile Picture component.
 */
export const ProfilePicture = ({
  size = 250,
  className = "",
}: ProfilePictureProps) => {
  return (
    <Image
      src="/jps-headshot-circle.webp"
      alt="A headshot photo of Paul Sullivan"
      width={size}
      height={size}
      priority
      className={`[transition:width_0.4s,height_0.4s,border-width_0.4s] motion-reduce:[transition:none] z-20 max-w-40 md:max-w-full rounded-full border-8 bg-jps-cream dark:bg-black border-jps-cream dark:border-black motion-safe:animate-jump-in motion-safe:animate-once ${className}`}
    />
  );
};
