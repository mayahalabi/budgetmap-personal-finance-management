import { useNavigate } from "react-router-dom";

export function useLogout() {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("user_id");

        navigate("/login");
    };

    return { logout };
}
