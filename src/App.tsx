import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import VHNavbar from '@core/Presentation/Components/organisms/NavBar/Navbar'
import Footer from '@core/Presentation/Components/organisms/Footer/Footer'
import ErrorBoundary from '@core/Presentation/Components/organisms/ErrorBoundary/ErrorBoundary'
import NotFoundPage from '@core/Presentation/Components/organisms/NotFoundPage/NotFoundPage'


import { isAuthenticatedAtom } from "@core/Presentation/Storage/AuthAtom";
import { useAtomValue } from "jotai";
import { useLogout } from "@auth/Presentation/Hooks/useLogout";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys";
import { lazy, Suspense, useEffect } from 'react';
import AppLoader from "@core/Presentation/Components/molecules/AppLoader/AppLoader";
import { UserRoles } from '@auth/Domain/Enums/UserRoles.ts';
import { UseToast } from '@core/Presentation/Hooks/UseToast'
import { handleAuthUnauthorized } from '@auth/Presentation/Utils/AuthUnauthorizedHandler'
import { useTranslation } from 'react-i18next'
const Registro = lazy(() => import('@auth/Presentation/pages/Registro/Registration.tsx'))
const Login = lazy(() => import("@auth/Presentation/pages/Login/Login"))
const ForgotPassword = lazy(() => import("@auth/Presentation/pages/ForgotPassword/ForgotPassword"))
const ResetPassword = lazy(() => import("@auth/Presentation/pages/ResetPassword/ResetPassword"))
const Verification = lazy(() => import("@auth/Presentation/pages/Verification/Verification"))
const RegistroExitoso = lazy(() => import("@auth/Presentation/pages/RegistroExitoso/SuccessfulRegistration.tsx"))
const CuentaInactiva = lazy(() => import("@auth/Presentation/pages/CuentaInactiva/InactiveAccount"))
const Dashboard = lazy(() => import("@dashboard/Admin/Presentation/Pages/Dashboard"))
const AdminLayout = lazy(() => import("@core/Presentation/Layouts/AdminLayout"))
const TherapistIndex = lazy(() => import("@therapist/Admin/Presentation/Pages/TherapistIndex"))
const Emails = lazy(() => import('@emails/Admin/Presentation/Screens/EmailsForAction/Emails'))
const TemplateManagement = lazy(() => import('@emails/Admin/Presentation/Screens/TemplatesManagement/TemplateManagement'))
const RecordingsPage = lazy(() => import('@recordings/Admin/Presentation/Pages/RecordingsPage'))
const ProductInfoPage = lazy(() => import('@catalog/Admin/Presentation/Pages/ProductInfoPage'))
const BundlesPage = lazy(() => import('@catalog/Admin/Presentation/Pages/BundlesPage'))
const EventsPage = lazy(() => import('@events/Admin/Presentation/Pages/EventsPage'))
const SubscriptionPlansPage = lazy(() => import('@subscriptionPlans/Admin/Presentation/Pages/SubscriptionPlansPage'))
const AdminUsersPage = lazy(() => import('@users/Presentation/pages/AdminUsers/AdminUsersPage'))
const Profile = lazy(() => import('@users/Presentation/pages/Profile/Profile'))
// const TherapistPage = lazy(() => import('@therapist/User/Presentation/Pages/TherapistPage/TherapistPage'))
const LandingPage = lazy(() => import('@landing/Presentation/Pages/Landing'))
// const TerapeutasHome = lazy(() => import('@therapist/User/Presentation/Pages/TerapetuasHome'))
const FreeClassesPage = lazy(() => import('@freeclasses/Presentation/Pages/FreeClassesPage/FreeClassesPage'))
const PrivacyPolicy = lazy(() => import('@legal/Presentation/Pages/PrivacyPolicy/PrivacyPolicy'))
const LegalNotice = lazy(() => import('@legal/Presentation/Pages/LegalNotice/LegalNotice'))
const TermsOfService = lazy(() => import('@legal/Presentation/Pages/TermsOfService/TermsOfService'))
const ActivitiesPage = lazy(() => import('@/Modules/Features/Activities/Presentation/Pages/ActivitiesPage'))
const SubscriptionLanding = lazy(() => import('@/Modules/Features/SubscriptionLanding/Presentation/Pages/SubscriptionLanding'))
const SubscriptionLandingHowItWorks = lazy(() => import('@/Modules/Features/SubscriptionLanding/Presentation/Pages/SubscriptionLandingHowItWorks'))
const UserRecordingsPage = lazy(() => import('@recordings/User/Presentation/Pages/RecordingsPage'))
const CarmenMartinPage = lazy(() => import('@/Modules/Features/AboutCarmen/Presentation/Pages/CarmenMartinPage/CarmenMartinPage'))

function App() {

    const isAuthenticated = useAtomValue(isAuthenticatedAtom);
    const { logout } = useLogout();
    const { ShowNotification } = UseToast();
    const { t } = useTranslation();
    const { pathname } = useLocation();

    const ROUTES_WITHOUT_NAVBAR = ['/clases-gratuitas'];
    const normalizedPath = pathname.replace(/\/$/, '');
    const hideNavbar = ROUTES_WITHOUT_NAVBAR.includes(normalizedPath);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    useEffect(() => {
        const handler = (event: Event) => {
            handleAuthUnauthorized(event, { logout, showNotification: ShowNotification, translate: t });
        };
        window.addEventListener("auth:unauthorized", handler);
        return () => window.removeEventListener("auth:unauthorized", handler);
    }, [logout, ShowNotification, t]);

    function getRole(): UserRoles {
        return localStorage.getItem(STORAGE_KEYS.ROLE) as UserRoles ?? UserRoles.User;
    }

    function isAdmin(): boolean {
        return getRole() === UserRoles.Admin && isAuthenticated;
    }


    return (
        <>
            {!hideNavbar && <VHNavbar isAuthenticated={isAuthenticated} onLogout={logout} role={getRole()} />}

            <div className="app-content">
                <ErrorBoundary>
                    <Suspense fallback={<AppLoader />}>

                        <Routes>
                        <Route path="/" element={<LandingPage />} />
                        {
                            !isAuthenticated && (
                                <>
                                    <Route path="/registro" element={<Registro />} />
                                    <Route path="/registro-exitoso" element={<RegistroExitoso />} />
                                    <Route path="/login" element={<Login />} />
                                    <Route path="/cuenta-inactiva" element={<CuentaInactiva />} />
                                    <Route path="/forgot-password" element={<ForgotPassword />} />
                                    <Route path="/recover-password" element={<ResetPassword />} />
                                    <Route path="/verify" element={<Verification />} />
                                </>)
                        }

                        {
                            isAuthenticated && (
                                <>
                                    <Route path="/profile/:id" element={<Profile />} />
                                </>

                            )
                        }

                        {
                            isAdmin() && (
                                <>
                                    <Route path="/admin" element={<AdminLayout />}>
                                        <Route index element={<Navigate to="/admin/dashboard" replace />} />
                                        <Route path="/admin/dashboard" element={<Dashboard />} />
                                        <Route path="/admin/therapists" element={<TherapistIndex />} />
                                        <Route path="/admin/emails" element={<Emails />} />
                                        <Route path="/admin/emails/templates" element={<TemplateManagement />} />
                                        <Route path="/admin/recordings" element={<RecordingsPage />} />
                                        <Route path="/admin/catalog/:refId" element={<ProductInfoPage />} />
                                        <Route path="/admin/bundles" element={<BundlesPage />} />
                                        <Route path="/admin/events" element={<EventsPage />} />
                                        <Route path="/admin/subscription-plans" element={<SubscriptionPlansPage />} />
                                        <Route path="/admin/users" element={<AdminUsersPage />} />
                                    </Route>
                                </>
                            )
                        }
                        {/*<Route path="/terapeutas" element={<TerapeutasHome />} />*/}
                        {/*<Route path="/terapeutas/:id" element={<TherapistPage />} />*/}
                        <Route path="/clases-gratuitas" element={<FreeClassesPage />} />
                        <Route path="/carmen-martin" element={<CarmenMartinPage />} />
                        <Route path="/politica-de-privacidad" element={<PrivacyPolicy />} />
                        <Route path="/aviso-legal" element={<LegalNotice />} />
                        <Route path="/terminos-y-condiciones" element={<TermsOfService />} />
                        <Route path="/actividades" element={<ActivitiesPage />} />
                        <Route path="/subscripcion" element={<SubscriptionLanding />} />
                        <Route path="/subscripcion/como-funciona" element={<SubscriptionLandingHowItWorks />} />
                        <Route path="/grabaciones" element={<UserRecordingsPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                    </Suspense>
                </ErrorBoundary>
            </div>

            {!hideNavbar && <Footer />}
        </>
    )
}

export default App
