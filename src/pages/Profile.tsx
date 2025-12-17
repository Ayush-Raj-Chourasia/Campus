import { Link, useNavigate } from "react-router-dom";
import { Logo } from "@/components/icons/Logo";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Shield } from "lucide-react";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = sessionStorage.getItem("currentUser");
    if (data) setUser(JSON.parse(data));
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">No user signed in</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-xl mx-auto bg-card p-6 rounded-xl border border-border">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center text-xl font-semibold">{user.fullName?.charAt(0)}</div>
            <div>
              <h2 className="text-2xl font-semibold">{user.fullName}</h2>
              <p className="text-sm text-muted-foreground">{user.collegeEmail}</p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <p><strong>Phone:</strong> {user.phoneNumber || "-"}</p>
            <p><strong>College:</strong> {user.collegeEmail?.split("@")[1] || "-"}</p>
          </div>

          <div className="mt-6 flex gap-2">
            <Button onClick={() => navigate('/edit-profile')}>Edit Profile</Button>
            <Button variant="outline" onClick={() => { sessionStorage.removeItem('currentUser'); navigate('/login'); }}>Sign out</Button>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4 text-green-600" />
            <span>College-verified accounts only</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
