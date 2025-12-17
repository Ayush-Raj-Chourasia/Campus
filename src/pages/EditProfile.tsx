import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const EditProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    const data = sessionStorage.getItem("currentUser");
    if (data) {
      const u = JSON.parse(data);
      setUser(u);
      setFullName(u.fullName || "");
      setPhoneNumber(u.phoneNumber || "");
    }
  }, []);

  const handleSave = () => {
    if (!user) return;
    const updated = { ...user, fullName, phoneNumber };
    sessionStorage.setItem("currentUser", JSON.stringify(updated));

    // Update in localStorage users list if present
    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const idx = users.findIndex((x: any) => x.collegeEmail === updated.collegeEmail);
      if (idx !== -1) {
        users[idx] = { ...users[idx], ...updated };
        localStorage.setItem("users", JSON.stringify(users));
      }
    } catch (e) {
      // ignore
    }

    toast.success("Profile updated");
    navigate('/profile');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-md mx-auto bg-card p-6 rounded-xl border border-border">
          <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>

          <div className="space-y-4">
            <div>
              <Label>College Email (read-only)</Label>
              <Input value={user.collegeEmail} readOnly />
            </div>

            <div>
              <Label>Full Name</Label>
              <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>

            <div>
              <Label>Phone Number</Label>
              <Input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0,10))} />
            </div>

            <div>
              <Label>Profile Photo (optional)</Label>
              <input type="file" accept="image/*" onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  const dataUrl = reader.result as string;
                  const updated = { ...user, avatar: dataUrl };
                  setUser(updated);
                  sessionStorage.setItem('currentUser', JSON.stringify(updated));
                };
                reader.readAsDataURL(file);
              }} />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave}>Save</Button>
              <Button variant="outline" onClick={() => navigate('/profile')}>Cancel</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
