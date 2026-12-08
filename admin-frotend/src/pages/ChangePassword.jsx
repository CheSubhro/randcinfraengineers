
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, ShieldCheck, Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { updateAdminPassword } from "@/store/authSlice";

export default function ChangePassword() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false,
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value,
        }));
    };

    const togglePassword = (field) => {
        setShowPasswords((current) => ({
            ...current,
            [field]: !current[field],
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (formData.newPassword.length < 12) {
            setError("New password must be at least 12 characters.");
            return;
        }

        if (formData.newPassword !== formData.confirmPassword) {
            setError("New password and confirm password do not match.");
            return;
        }

        if (formData.currentPassword === formData.newPassword) {
            setError("New password must be different from current password.");
            return;
        }

        setLoading(true);

        try {
            await updateAdminPassword(formData);

            navigate("/login", {
                replace: true,
                state: {
                    message: "Password changed successfully. Please sign in with your new password.",
                },
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to change password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const passwordFields = [
        {
            name: "currentPassword",
            label: "Current Password",
            placeholder: "Enter current password",
            key: "current",
        },
        {
            name: "newPassword",
            label: "New Password",
            placeholder: "Enter new password",
            key: "new",
        },
        {
            name: "confirmPassword",
            label: "Confirm New Password",
            placeholder: "Re-enter new password",
            key: "confirm",
        },
    ];

    return (
        <div className="mx-auto w-full max-w-3xl space-y-6">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Change Password
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Update your administrator account password.
                </p>
            </div>

            {/* Password Form */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100">
                            <LockKeyhole className="size-5 text-slate-700" />
                        </div>

                        <div>
                            <CardTitle>Update Your Password</CardTitle>
                            <CardDescription className="mt-1">
                                Enter your current password and choose a new one.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {error && (
                            <div
                                role="alert"
                                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                            >
                                {error}
                            </div>
                        )}

                        {passwordFields.map((field) => (
                            <div key={field.name} className="space-y-2">
                                <Label htmlFor={field.name}>
                                    {field.label}
                                </Label>

                                <div className="relative">
                                    <Input
                                        id={field.name}
                                        name={field.name}
                                        type={
                                            showPasswords[field.key]
                                                ? "text"
                                                : "password"
                                        }
                                        value={formData[field.name]}
                                        onChange={handleChange}
                                        placeholder={field.placeholder}
                                        autoComplete="new-password"
                                        required
                                        disabled={loading}
                                        minLength={
                                            field.name === "newPassword" ||
                                                field.name === "confirmPassword"
                                                ? 12
                                                : undefined
                                        }
                                        className="h-11 rounded-xl pr-12"
                                    />

                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-1 top-1/2 size-9 -translate-y-1/2"
                                        onClick={() => togglePassword(field.key)}
                                        aria-label={
                                            showPasswords[field.key]
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        {showPasswords[field.key] ? (
                                            <EyeOff className="size-4" />
                                        ) : (
                                            <Eye className="size-4" />
                                        )}
                                    </Button>
                                </div>
                            </div>
                        ))}

                        {/* Password Requirements */}
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                            <div className="flex items-start gap-3">
                                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-slate-600" />

                                <div>
                                    <p className="text-sm font-semibold text-slate-800">
                                        Password Requirements
                                    </p>

                                    <ul className="mt-2 space-y-1 text-xs text-slate-600">
                                        <li>• At least 12 characters</li>
                                        <li>• Must be different from your current password</li>
                                        <li>• Confirm password must match</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                            <Button
                                type="button"
                                variant="outline"
                                disabled={loading}
                                onClick={() => navigate("/profile")}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                disabled={
                                    loading ||
                                    !formData.currentPassword ||
                                    !formData.newPassword ||
                                    !formData.confirmPassword
                                }
                                className="bg-slate-800 text-white hover:bg-slate-700"
                            >
                                {loading ? "Updating..." : "Update Password"}
                            </Button>
                        </div>

                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
