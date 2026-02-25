import { useLocation } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';


export default function PageNotFound({}) {
    const location = useLocation();
    const pageName = location.pathname.substring(1);

    const { data: authData, isFetched } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try {
                const user = await base44.auth.me();
                return { user, isAuthenticated: true };
            } catch (error) {
                return { user: null, isAuthenticated: false };
            }
        }
    });

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-light">
            <div className="w-100" style={{ maxWidth: '28rem' }}>
                <div className="text-center d-flex flex-column gap-4">
                    {/* 404 Error Code */}
                    <div className="d-flex flex-column gap-2">
                        <h1 className="display-1 fw-light text-secondary opacity-25">404</h1>
                        <div className="bg-secondary opacity-25 mx-auto rounded" style={{ height: '2px', width: '4rem' }}></div>
                    </div>

                    {/* Main Message */}
                    <div className="d-flex flex-column gap-3">
                        <h2 className="h3 fw-medium text-dark">
                            Page Not Found
                        </h2>
                        <p className="text-muted leading-relaxed">
                            The page <span className="fw-medium text-secondary">"{pageName}"</span> could not be found in this application.
                        </p>
                    </div>

                    {/* Admin Note */}
                    {isFetched && authData.isAuthenticated && authData.user?.role === 'admin' && (
                        <div className="mt-4 p-4 bg-light rounded border">
                            <div className="d-flex align-items-start gap-3">
                                <div className="flex-shrink-0 rounded-circle bg-warning-subtle d-flex align-items-center justify-content-center mt-1" style={{ width: '1.25rem', height: '1.25rem' }}>
                                    <div className="rounded-circle bg-warning" style={{ width: '0.5rem', height: '0.5rem' }}></div>
                                </div>
                                <div className="text-start d-flex flex-column gap-1">
                                    <p className="small fw-medium text-dark mb-0">Admin Note</p>
                                    <p className="small text-muted mb-0">
                                        This could mean that the AI hasn't implemented this page yet. Ask it to implement it in the chat.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Action Button */}
                    <div className="pt-3">
                        <button
                            onClick={() => window.location.href = '/'}
                            className="btn btn-white border d-inline-flex align-items-center gap-2 text-secondary fw-medium hover-bg-light"
                            style={{ backgroundColor: '#fff' }}
                        >
                            <svg className="w-4 h-4" style={{ width: '1rem', height: '1rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Go Home
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}