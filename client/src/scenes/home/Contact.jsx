import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { contactus } from '../../assets';

export const Contact = ({ motorcycle = false }) => {
    const form = useRef();
    const [status, setStatus] = useState('idle');
    const pending = useRef(false);

    const sendEmail = async (e) => {
        e.preventDefault();
        if (pending.current) return;
        pending.current = true;
        setStatus('sending');
        try {
            await emailjs.sendForm('service_3m8lq6v', 'template_3gozzmd', form.current, {
                publicKey: 'K-1RrqgaTjullNpjd',
            });
            form.current?.reset();
            setStatus('success');
        } catch (error) {
            console.error('Inquiry delivery failed:', error);
            setStatus('error');
        } finally {
            pending.current = false;
        }
    };

    return (
        <div
            style={{
                backgroundColor: 'black',
                color: 'white',
                padding: '40px 20px',
                position: 'relative',
            }}
        >
            <div id={motorcycle ? "inquiry" : undefined} style={{ maxWidth: '600px', margin: '0 auto', scrollMarginTop: 90 }}>
                <div style={{ marginBottom: '15px' }}>
                    <div style={{ textAlign: 'center' }}>
                        {motorcycle ? <><h2 style={{ fontSize: 30, marginBottom: 12 }}>Service Inquiry</h2><p style={{ color: "#ccc", lineHeight: 1.7, marginBottom: 24 }}>Questions about your motorcycle, specialty services or multiple bikes? Tell us what you need.</p></> : <img
                            src={contactus}
                            alt="Appointment Icon"
                            style={{ width: '150px', height: '150px' }}
                        />}
                        <div
                            style={{
                                padding: '20px',
                                borderRadius: '5px',
                                backgroundColor: '#1a1a1a',
                            }}
                        >
                            <form ref={form} onSubmit={sendEmail}>
                                {/* Row 1 */}
                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '15px',
                                        marginBottom: '15px',
                                    }}
                                >
                                    <div
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'flex-start',
                                            width: '100%',
                                            gap: '10px',
                                        }}
                                    >
                                        <label style={{ marginLeft: '5px' }}>Name</label>
                                        <input
                                            type="text"
                                            name="from_name" required
                                            style={{
                                                width: '100%',
                                                padding: '10px',
                                                fontSize: '16px',
                                                borderRadius: '5px',
                                                boxSizing: 'border-box',
                                                marginBottom: '10px',
                                                backgroundColor: 'white',
                                                color: 'black',
                                            }}
                                            placeholder="Name"
                                        />
                                    </div>
                                    <div
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'flex-start',
                                            width: '100%',
                                            gap: '10px',
                                        }}
                                    >
                                        <label style={{ marginLeft: '5px' }}>Email</label>
                                        <input
                                            type="email"
                                            name="from_email" required
                                            style={{
                                                width: '100%',
                                                padding: '10px',
                                                fontSize: '16px',
                                                borderRadius: '5px',
                                                boxSizing: 'border-box',
                                                marginBottom: '10px',
                                                backgroundColor: 'white',
                                                color: 'black',
                                            }}
                                            placeholder="Email"
                                        />
                                    </div>
                                </div>
                                {/* Row 2 */}
                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '15px',
                                        marginBottom: '15px',
                                    }}
                                >
                                    <div
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'flex-start',
                                            width: '100%',
                                            gap: '10px',
                                        }}
                                    >
                                        <label style={{ marginLeft: '5px' }}>Message</label>
                                        <textarea
                                            rows={3}
                                            name="message" required
                                            style={{
                                                width: '100%',
                                                padding: '10px',
                                                fontSize: '16px',
                                                borderRadius: '5px',
                                                boxSizing: 'border-box',
                                                marginBottom: '10px',
                                                backgroundColor: 'white',
                                                color: 'black',
                                            }}
                                            placeholder={motorcycle ? "Motorcycle year/model, location and your question" : "Message"}
                                        />
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === "sending"}
                                    style={{
                                        border: 'none',
                                        padding: '10px 20px',
                                        borderRadius: '5px',
                                        fontSize: '16px',
                                        cursor: 'pointer',
                                        transition: 'background-color 0.3s ease',
                                    }}
                                >
                                    {status === "sending" ? "Sending..." : motorcycle ? "Send Inquiry" : "Send"}
                                </button>
                                {status === 'success' && (
                                    <div role="status" style={{ marginTop: 16, padding: 14, background: '#173b26', color: '#fff', border: '1px solid #6db98a', borderRadius: 4 }}>
                                        Thank you! Your inquiry has been submitted successfully. We'll be in touch.
                                    </div>
                                )}
                                {status === 'error' && (
                                    <div role="alert" style={{ marginTop: 16, padding: 14, background: '#412020', color: '#fff', border: '1px solid #e39b9b', borderRadius: 4 }}>
                                        Your inquiry could not be sent. Your information has been preserved. Please try again or call <a href="tel:+15202514949" style={{ color: '#fff', textDecoration: 'underline' }}>520-251-4949</a>.
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};