import { useRef, useState } from "react";
import { authService } from "../../services/authService";
import { storage, STORAGE_KEYS } from "../../utils/storageHelper";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../../slices/authSlice";

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [passcode, setPasscode] = useState(["", "", "", ""]);

    const inputsRef = useRef([]);
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleChange = (value, index) => {
        if (!/^\d?$/.test(value)) return;

        const newPasscode = [...passcode];
        newPasscode[index] = value;
        setPasscode(newPasscode);

        // Move to next input
        if (value && index < 3) {
            inputsRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !passcode[index] && index > 0) {
            inputsRef.current[index - 1].focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const finalPasscode = passcode.join("");
        try {
            const response = await authService.loginUser({ username, password: finalPasscode })
            console.log(response, 'response user')
            if (response?.status === 200) {
                dispatch(setUser(response?.data?.user))
                const { token } = response.data;
                storage.set(STORAGE_KEYS.ACCESS_TOKEN, token);
                navigate("/dashboard")
            } else {
                console.log("something went wrong")
            }

        } catch (error) {
            console.log("error:", error);

        }

    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 px-4">
            <div className="bg-white shadow-2xl rounded-3xl p-12 w-full max-w-md text-center">

                {/* Title */}
                <h1 className="text-4xl font-bold text-amber-700 mb-2">
                    Beegum Chai Cafe
                </h1>
                <p className="text-lg text-gray-500 mb-10">
                    Staff Login
                </p>

                <form onSubmit={handleSubmit} className="space-y-8">

                    {/* Username */}
                    <div>
                        <label className="block text-lg font-medium text-gray-700 mb-3 text-left">
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            className="w-full px-5 py-4 text-lg border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
                            placeholder="Enter username"
                        />
                    </div>

                    {/* Passcode OTP */}
                    <div>
                        <label className="block text-lg font-medium text-gray-700 mb-4 text-left">
                            4-Digit Passcode
                        </label>

                        <div className="flex justify-between gap-4">
                            {passcode.map((digit, index) => (
                                <input
                                    key={index}
                                    type="password"
                                    maxLength="1"
                                    value={digit}
                                    ref={(el) => (inputsRef.current[index] = el)}
                                    onChange={(e) => handleChange(e.target.value, index)}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    className="w-16 h-16 text-2xl text-center border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full bg-amber-600 hover:bg-amber-700 text-white text-lg font-semibold py-4 rounded-xl transition duration-200 shadow-md"
                    >
                        Login
                    </button>
                </form>

            </div>
        </div>
    );
};

export default LoginPage;
