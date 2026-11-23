"use client";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import Swal from "sweetalert2";

const ContactFormCustom = ({ variant, onSuccess }) => {
    const [phone, setPhone] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const isModal = variant === "modal";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.target);
        const data = {
            firstName: formData.get("firstName"),
            lastName: formData.get("lastName"),
            email: formData.get("email"),
            mobile: phone,
            subject: formData.get("subject"),
            message: formData.get("message"),
        };

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (result.success) {
                e.target.reset();
                setPhone("");
                onSuccess?.();

                await Swal.fire({
                    icon: "success",
                    title: "Message Sent!",
                    text: result.message,
                    confirmButtonColor: "var(--tj-color-theme-primary)",
                });
            } else {
                throw new Error(result.error || "Something went wrong");
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: error.message,
                confirmButtonColor: "var(--tj-color-theme-primary)",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const FormWrapper = isModal ? "div" : "section";

    return (
        <FormWrapper className={`tj-contact-form-section${isModal ? " contact-form-modal-layout" : " section-gap-bottom"}`}>
            <div className={isModal ? "" : "container"}>
                <div className={isModal ? "" : "row justify-content-center"}>
                    <div className={isModal ? "" : "col-lg-10"}>
                        <div className={`contact-form-wrapper${isModal ? "" : " p-5 wow fadeInUp"}`} data-wow-delay={isModal ? undefined : ".1s"}>
                            <h3 id={isModal ? "contact-request-title" : undefined} className={`title text-center${isModal ? " contact-request-form-title" : " mb-5"}`}>
                                {isModal ? "Tell us who you need" : "Send Us a Message"}
                            </h3>
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="row">
                                    <div className={`col-md-6 ${isModal ? "mb-3" : "mb-4"}`}>
                                        <div className="form-input">
                                            <input
                                                type="text"
                                                name="firstName"
                                                placeholder="First Name*"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className={`col-md-6 ${isModal ? "mb-3" : "mb-4"}`}>
                                        <div className="form-input">
                                            <input
                                                type="text"
                                                name="lastName"
                                                placeholder="Last Name*"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className={`col-md-6 ${isModal ? "mb-3" : "mb-4"}`}>
                                        <div className="form-input">
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Email Address*"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className={`col-md-6 ${isModal ? "mb-3" : "mb-4"}`}>
                                        <div className="form-input custom-phone-input">
                                            <PhoneInput
                                                country={"us"}
                                                value={phone}
                                                onChange={(phone) => setPhone(phone)}
                                                enableSearch={true}
                                                searchPlaceholder="Search country..."
                                                searchNotFound="No country found"
                                                inputProps={{
                                                    name: 'mobile',
                                                    required: true,
                                                    autoFocus: false
                                                }}
                                                containerClass="phone-container"
                                                inputClass="phone-input-field"
                                                buttonClass="phone-dropdown-button"
                                            />
                                        </div>
                                    </div>
                                    <div className={`col-md-12 ${isModal ? "mb-3" : "mb-4"}`}>
                                        <div className="form-input">
                                            <input
                                                type="text"
                                                name="subject"
                                                placeholder={isModal ? "Hiring need (e.g. IT, operations, skilled trades)*" : "Subject*"}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className={`col-md-12 ${isModal ? "mb-3" : "mb-4"}`}>
                                        <div className="form-input">
                                            <textarea
                                                name="message"
                                                placeholder="Your Message*"
                                                rows={isModal ? "3" : "5"}
                                                required
                                            ></textarea>
                                        </div>
                                    </div>
                                    <div className="col-12 text-center">
                                        <ButtonPrimary
                                            type={"submit"}
                                            text={isSubmitting ? "Sending..." : isModal ? "Send staffing request" : "Send Message"}
                                            disabled={isSubmitting}
                                        />
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </FormWrapper>
    );
};

export default ContactFormCustom;
