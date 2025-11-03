"use client";
import {useRouter} from "next/navigation";
import LoginSignupForm from "@/components/LoginSignupForm";

export default function Login() {
    const router = useRouter();
    return (
        <>
            <LoginSignupForm />
        </>
    );
}
