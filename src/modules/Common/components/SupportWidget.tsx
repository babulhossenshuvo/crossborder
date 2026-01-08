import React, { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';

export const SupportWidget: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <div
            className="animate-fade-in"
            style={{
                position: 'fixed',
                bottom: '24px',
                right: '24px',
                width: '340px',
                background: '#ffffff',
                borderRadius: '12px',
                boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                border: '1px solid #e2e8f0',
                zIndex: 9999, // High z-index to ensure visibility
                overflow: 'hidden'
            }}
        >
            {/* Header / Title */}
            <div style={{
                padding: '16px 20px',
                borderBottom: '1px solid #f1f5f9',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#f8fafc'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 0 2px rgba(34, 197, 94, 0.2)' }} />
                    <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>Developer Support</span>
                </div>
                <button
                    onClick={() => setIsVisible(false)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '4px',
                        color: '#94a3b8',
                        display: 'flex'
                    }}
                >
                    <X size={16} />
                </button>
            </div>

            {/* Content */}
            <div style={{ padding: '20px' }}>
                <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: '1.6', marginBottom: '16px' }}>
                    If you have any questions or need usage assistance, please contact the development team directly:
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Babul */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <div style={{
                            marginTop: '2px',
                            minWidth: '32px', height: '32px',
                            borderRadius: '8px',
                            background: '#dcfce7',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#16a34a'
                        }}>
                            <MessageCircle size={16} />
                        </div>
                        <div>
                            <span style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#1e293b' }}>Babul Hossen</span>
                            <a href="https://wa.me/8801858404743" target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem', color: '#16a34a', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                                +880 1858-404743 (You)
                            </a>
                        </div>
                    </div>

                    {/* Kanon */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <div style={{
                            marginTop: '2px',
                            minWidth: '32px', height: '32px',
                            borderRadius: '8px',
                            background: '#dcfce7',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#16a34a'
                        }}>
                            <MessageCircle size={16} />
                        </div>
                        <div>
                            <span style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#1e293b' }}>Kanon Hossan</span>
                            <a href="https://wa.me/8801407958241" target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem', color: '#16a34a', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                                +880 1407-958241
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
