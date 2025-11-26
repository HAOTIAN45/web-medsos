export default function Avatar({ src, size = "40px" }) {
    return (
        <img
            src={src || "default-avatar.png"}
            alt="avatar"
            style={{ width: size, height: size }}
        />
    )
}