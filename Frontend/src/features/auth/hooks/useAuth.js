import { useContext, useEffect } from "react";

import { AuthContext } from "../authContext";
import {
    login,
    register,
    logout,
    getMe
} from "../services/auth.api";

export const useAuth = () => {

    const context = useContext(AuthContext);

    const {
        user,
        setUser,
        loading,
        setLoading
    } = context;

    const handleLogin = async ({ email, password }) => {
        setLoading(true);

        try {
            const data = await login({ email, password });
            setUser(data.user);

        } catch (err) {
            console.error("Login failed:", err);

        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);

        try {
            const data = await register({
                username,
                email,
                password
            });

            setUser(data.user);

        } catch (err) {
            console.error("Registration failed:", err);

        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);

        try {
            await logout();
            setUser(null);

        } catch (err) {
            console.error("Logout failed:", err);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {

        const getAndSetUser = async () => {

            try {
                const data = await getMe();
                setUser(data.user);

            } catch (err) {
                console.error("Get current user failed:", err);
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        getAndSetUser();

    }, [  setUser, setLoading]);  //DEPDENDENCY ARRAY: setUser and setLoading are stable functions from context, so they won't change between renders. This ensures the effect runs only once on mount.

    return {
        user,
        loading,
        handleRegister,
        handleLogin,
        handleLogout
    };
};