// Password-reset pages. They live outside /admin because the proxy sends
// signed-out visitors of /admin/* to the login page, and the email link must
// land here before there is a session.
export const metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }) {
  return children;
}
