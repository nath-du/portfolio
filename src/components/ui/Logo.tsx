import "./Logo.css";

interface PropsLogo {
    className?: string;
    titolo?: string;
}

function Logo({ className = "", titolo = "nath.dev" }: PropsLogo) {
    return (
        <svg
            viewBox="0 0 813 220"
            xmlns="http://www.w3.org/2000/svg"
            className={`logo ${className}`}
            role="img"
            aria-label={titolo}
        >
            {}
            <path
                fill="currentColor"
                d="M 10 11 L 74.5 11 L 77 13.5 L 187.5 171 L 188 11 L 228.5 11 L 229 11.5 L 229 209 L 178.5 209 L 177.5 208 L 163.5 208 L 162 206.5 L 53 50 L 51 50.5 L 51 208.5 L 50.5 209 L 10 209 L 10 11 Z"
            />
            {}
            <path
                fill="currentColor"
                d="M 345.5 11 L 384.5 11 L 385.5 12 L 405 12 L 505 208.5 L 456 209 L 437.5 172 L 335 171.5 L 354 134 L 416.5 134 L 417 131.5 L 375 49 Q 372.3 47.9 373 50.5 L 291.5 208 L 282.5 208 L 281.5 209 L 248.5 209 L 245 208 Q 293.4 108.2 345.5 11 Z"
            />
            {}
            <path
                fill="currentColor"
                d="M 452 13 L 728.5 13 L 729 13.5 L 729 57 L 575 57 L 575 211.5 L 574.5 212 L 530 212 L 530 57 L 452 57 L 452 13 Z"
            />
            {}
            <path
                fill="currentColor"
                d="M 758 13 L 802.5 13 L 803 13.5 L 803 212 L 758 212 L 758 157 L 648 157 L 648 212 L 604 212 L 604 82 L 648 82 L 648 112.5 L 648.5 113 L 758 113 L 758 13 Z"
            />
        </svg>
    );
}

export default Logo;