import type {
  ContactInfoType,
  FocusAreaIconName,
  SocialPlatform,
} from "@/data/type";

export function CenterLeafIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      fill="none"
      className="h-7 w-7 shrink-0"
    >
      <path
        d="M22.5 5.5C14.8 5.5 8.8 9.2 6.3 15.2C5.6 16.9 5.4 18.7 5.7 20.4L4.1 22C3.7 22.4 3.7 23 4.1 23.4C4.5 23.8 5.1 23.8 5.5 23.4L7.1 21.8C8.8 22.1 10.6 21.8 12.4 21C18.2 18.3 22.5 12.6 22.5 5.5Z"
        fill="#66B05A"
      />
      <path
        d="M8.5 19.8C10.9 16.4 14.2 13.4 18.4 11"
        stroke="#ECF6EB"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CareIcon({
  icon,
  className = "h-7 w-7",
  pulseStroke = "#FFFFFF",
}: {
  icon: FocusAreaIconName;
  className?: string;
  pulseStroke?: string;
}) {
  switch (icon) {
    case "GraduationCap":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="currentColor"
          className={className}
        >
          <path d="M16 5L3 11.5L16 18L26.5 12.75V20.5H29V11.5L16 5Z" />
          <path d="M7.5 15.8V21.7C7.5 24.1 11.3 26.5 16 26.5C20.7 26.5 24.5 24.1 24.5 21.7V15.8L16 20L7.5 15.8Z" />
        </svg>
      );
    case "HeartPulse":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="none"
          className={className}
        >
          <path
            d="M16 27.5C16 27.5 4.5 20.1 4.5 11.9C4.5 8.1 7.4 5 11.1 5C13.3 5 15.1 6.1 16 7.7C16.9 6.1 18.7 5 20.9 5C24.6 5 27.5 8.1 27.5 11.9C27.5 20.1 16 27.5 16 27.5Z"
            fill="currentColor"
          />
          <path
            d="M7.5 15.2H11.4L13.4 11.2L16.3 19.2L18.7 13.7L20.3 15.2H24.5"
            stroke={pulseStroke}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Users":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="currentColor"
          className={className}
        >
          <circle cx="16" cy="10.2" r="3.4" />
          <circle cx="8.2" cy="12.2" r="2.6" />
          <circle cx="23.8" cy="12.2" r="2.6" />
          <path d="M16 15.2C12.3 15.2 9.5 17.5 9.5 20.6V24.5H22.5V20.6C22.5 17.5 19.7 15.2 16 15.2Z" />
          <path d="M8.2 16.4C5.7 16.4 4 18 4 20.3V23.5H8V20.6C8 19 8.7 17.6 9.8 16.6C9.3 16.5 8.8 16.4 8.2 16.4Z" />
          <path d="M23.8 16.4C23.2 16.4 22.7 16.5 22.2 16.6C23.3 17.6 24 19 24 20.6V23.5H28V20.3C28 18 26.3 16.4 23.8 16.4Z" />
        </svg>
      );
    case "Sprout":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="currentColor"
          className={className}
        >
          <path d="M15.8 16.5C15.8 11.4 19.6 7.3 24.8 7C25.1 12.2 21.1 16.5 15.8 16.5Z" />
          <path d="M15.4 18.8C10.9 18.8 7.4 15.4 7.2 10.9C11.7 10.9 15.4 14.4 15.4 18.8Z" />
          <path d="M14.7 16.2H16.9V25.5H14.7V16.2Z" />
        </svg>
      );
    case "HandHeart":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="currentColor"
          className={className}
        >
          <path d="M16 14.8C16 14.8 11.2 11.7 11.2 8.2C11.2 6.5 12.5 5.2 14.1 5.2C15 5.2 15.6 5.6 16 6.3C16.4 5.6 17 5.2 17.9 5.2C19.5 5.2 20.8 6.5 20.8 8.2C20.8 11.7 16 14.8 16 14.8Z" />
          <path d="M6.4 16.2C7.4 15.6 8.6 16 9.3 16.9L12.4 20.7H14.6C15.4 20.7 16 21.3 16 22.1C16 22.8 15.4 23.4 14.6 23.4H11.3C10.6 23.4 9.9 23.1 9.5 22.5L6.1 18.4C5.5 17.7 5.7 16.6 6.4 16.2Z" />
          <path d="M25.6 16.2C24.6 15.6 23.4 16 22.7 16.9L19.6 20.7H17.4C16.6 20.7 16 21.3 16 22.1C16 22.8 16.6 23.4 17.4 23.4H20.7C21.4 23.4 22.1 23.1 22.5 22.5L25.9 18.4C26.5 17.7 26.3 16.6 25.6 16.2Z" />
          <path d="M8.5 24.4H23.5C24.3 24.4 25 25 25 25.8C25 26.6 24.3 27.2 23.5 27.2H8.5C7.7 27.2 7 26.6 7 25.8C7 25 7.7 24.4 8.5 24.4Z" />
        </svg>
      );
    case "Handshake":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="currentColor"
          className={className}
        >
          <path d="M5.2 12.2L9.4 9.8L13.2 16.4L9 18.8L5.2 12.2Z" />
          <path d="M26.8 12.2L22.6 9.8L18.8 16.4L23 18.8L26.8 12.2Z" />
          <path d="M14.1 10.6C15 10 16.2 10 17.1 10.6L21.5 13.7L18.2 18.2L15.4 16.2L13.1 17.9C12.3 18.5 11.2 18.3 10.7 17.5C10.2 16.8 10.3 15.8 11 15.2L14.1 10.6Z" />
          <path d="M11.6 19.6L15.3 17.3L20.4 21C21.1 21.5 21.3 22.4 20.8 23.1C20.3 23.8 19.3 24 18.6 23.5L17.4 22.7L18.1 23.8C18.5 24.5 18.3 25.4 17.6 25.8C16.9 26.2 16 26 15.6 25.3L14.8 24.1L15.2 25.1C15.5 25.8 15.1 26.6 14.4 26.9C13.7 27.1 12.9 26.8 12.6 26.1L10.9 21.8C10.6 21 10.9 20 11.6 19.6Z" />
        </svg>
      );
    case "Utensils":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="currentColor"
          className={className}
        >
          <path d="M9.5 6C8.9 6 8.5 6.4 8.5 7V11.8C8.5 12.3 8.1 12.7 7.6 12.7C7.1 12.7 6.7 12.3 6.7 11.8V7C6.7 6.4 6.3 6 5.7 6C5.1 6 4.7 6.4 4.7 7V12.4C4.7 14.3 6 15.9 7.8 16.3V25.5C7.8 26.3 8.4 27 9.2 27C10 27 10.6 26.3 10.6 25.5V16.3C12.4 15.9 13.7 14.3 13.7 12.4V7C13.7 6.4 13.3 6 12.7 6C12.1 6 11.7 6.4 11.7 7V11.8C11.7 12.3 11.3 12.7 10.8 12.7C10.3 12.7 9.9 12.3 9.9 11.8V7C9.9 6.4 9.5 6 9.5 6Z" />
          <path d="M21.8 6C19.2 6 17.5 8.5 17.5 11.5C17.5 14 18.8 16.1 20.5 16.7V25.5C20.5 26.3 21.1 27 21.9 27C22.7 27 23.3 26.3 23.3 25.5V16.7C25 16.1 26.3 14 26.3 11.5C26.3 8.5 24.4 6 21.8 6Z" />
        </svg>
      );
    case "Leaf":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="none"
          className={className}
        >
          <path
            d="M25.5 6.5C16.8 6.5 10.2 10.7 7.5 17.3C6.8 19.1 6.5 21 6.8 22.8L5.1 24.5C4.6 25 4.6 25.8 5.1 26.3C5.6 26.8 6.4 26.8 6.9 26.3L8.6 24.6C10.4 24.9 12.4 24.6 14.3 23.7C20.8 20.7 25.5 14.3 25.5 6.5Z"
            fill="currentColor"
          />
          <path
            d="M10.2 22.2C13 18.3 16.8 14.8 21.4 12.3"
            stroke={pulseStroke}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function SocialIcon({
  platform,
  className = "h-4 w-4",
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case "facebook":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={className}
        >
          <path d="M11.6 17.5V10.7H13.9L14.2 8.1H11.6V6.4C11.6 5.6 11.8 5.1 12.9 5.1H14.3V2.7C14 2.7 13.1 2.6 12.1 2.6C9.9 2.6 8.5 3.9 8.5 6.2V8.1H6.2V10.7H8.5V17.5H11.6Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className={className}
        >
          <rect
            x="3.2"
            y="3.2"
            width="13.6"
            height="13.6"
            rx="3.8"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle
            cx="10"
            cy="10"
            r="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="13.9" cy="6.1" r="0.9" fill="currentColor" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={className}
        >
          <path d="M5.6 7.8H3.2V16H5.6V7.8ZM4.4 3.6C3.6 3.6 3 4.2 3 5C3 5.8 3.6 6.4 4.4 6.4C5.2 6.4 5.8 5.8 5.8 5C5.8 4.2 5.2 3.6 4.4 3.6ZM16.8 11.3C16.8 8.8 15.4 7.6 13.4 7.6C12 7.6 11.2 8.3 10.8 9V7.8H8.4V16H10.8V11.6C10.8 10.5 11.4 9.7 12.5 9.7C13.5 9.7 14.3 10.4 14.3 11.6V16H16.8V11.3Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={className}
        >
          <path d="M17.2 6.4C17 5.6 16.4 5 15.6 4.8C14.2 4.4 10 4.4 10 4.4C10 4.4 5.8 4.4 4.4 4.8C3.6 5 3 5.6 2.8 6.4C2.4 7.8 2.4 10 2.4 10C2.4 10 2.4 12.2 2.8 13.6C3 14.4 3.6 15 4.4 15.2C5.8 15.6 10 15.6 10 15.6C10 15.6 14.2 15.6 15.6 15.2C16.4 15 17 14.4 17.2 13.6C17.6 12.2 17.6 10 17.6 10C17.6 10 17.6 7.8 17.2 6.4ZM8.4 12.4V7.6L12.6 10L8.4 12.4Z" />
        </svg>
      );
  }
}

export function ContactGlyph({
  type,
  className = "h-5 w-5",
}: {
  type: ContactInfoType;
  className?: string;
}) {
  switch (type) {
    case "address":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
        >
          <path d="M12 2.5C8.1 2.5 5 5.6 5 9.5C5 14.7 12 21.5 12 21.5C12 21.5 19 14.7 19 9.5C19 5.6 15.9 2.5 12 2.5ZM12 12.2C10.5 12.2 9.3 11 9.3 9.5C9.3 8 10.5 6.8 12 6.8C13.5 6.8 14.7 8 14.7 9.5C14.7 11 13.5 12.2 12 12.2Z" />
        </svg>
      );
    case "email":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
        >
          <path d="M4 5.5C2.9 5.5 2 6.4 2 7.5V16.5C2 17.6 2.9 18.5 4 18.5H20C21.1 18.5 22 17.6 22 16.5V7.5C22 6.4 21.1 5.5 20 5.5H4ZM20 7.7L12 12.7L4 7.7H20ZM4 16.5V9.5L11.5 14.2C11.8 14.4 12.2 14.4 12.5 14.2L20 9.5V16.5H4Z" />
        </svg>
      );
    case "phone":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
        >
          <path d="M5.4 3.5C4.6 3.5 4 4.1 4 4.9C4 13.2 10.8 20 19.1 20C19.9 20 20.5 19.4 20.5 18.6V15.4C20.5 14.7 20 14.1 19.3 14L16.1 13.4C15.5 13.3 14.9 13.5 14.5 14L13.2 15.4C10.9 14.2 9.8 13.1 8.6 10.8L10 9.5C10.5 9.1 10.7 8.5 10.6 7.9L10 4.7C9.9 4 9.3 3.5 8.6 3.5H5.4Z" />
        </svg>
      );
  }
}
