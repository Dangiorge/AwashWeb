import AdminShell from "../componets/AdminShell";
import AdminSidebar from "../componets/AdminSidebar";


// This layout can remain a Server Component; it just renders a client shell
export default function AdminLayout({ children }) {
  return <AdminShell>
    <div className="mt-30">
        {children}
    </div>
    
    </AdminShell>
}
