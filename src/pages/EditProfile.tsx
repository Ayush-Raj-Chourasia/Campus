import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const EditProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    const data = sessionStorage.getItem("currentUser");
    if (data) {
      const u = JSON.parse(data);
      setUser(u);
      setPhoneNumber(u.phoneNumber || "");
      setBranch(u.branch || "");
      setYear(u.year || "");
    }
  }, []);

  const handleSave = () => {
    if (!user) return;
    const updated = { ...user, phoneNumber, branch, year };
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

          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3 mb-6">
            <p className="text-sm text-amber-800 dark:text-amber-200">
              📌 Name and college email cannot be changed for security reasons.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input value={user.fullName || ""} readOnly className="bg-muted cursor-not-allowed" />
              <p className="text-xs text-muted-foreground mt-1">Read-only • Set during signup</p>
            </div>

            <div>
              <Label>College Email</Label>
              <Input value={user.collegeEmail} readOnly className="bg-muted cursor-not-allowed" />
              <p className="text-xs text-muted-foreground mt-1">Read-only • Verified account</p>
            </div>

            <div className="pt-4 border-t border-border">
              <Label>Branch</Label>
              <Select value={branch} onValueChange={setBranch}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your branch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CSE">Computer Science & Engineering</SelectItem>
                  <SelectItem value="ECE">Electronics & Communication</SelectItem>
                  <SelectItem value="ME">Mechanical Engineering</SelectItem>
                  <SelectItem value="CE">Civil Engineering</SelectItem>
                  <SelectItem value="EE">Electrical Engineering</SelectItem>
                  <SelectItem value="ChE">Chemical Engineering</SelectItem>
                  <SelectItem value="BT">Biotechnology</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Year</Label>
              <Select value={year} onValueChange={setYear}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1st">1st Year</SelectItem>
                  <SelectItem value="2nd">2nd Year</SelectItem>
                  <SelectItem value="3rd">3rd Year</SelectItem>
                  <SelectItem value="4th">Final Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-4 border-t border-border">
              <Label>Phone Number</Label>
              <Input 
                value={phoneNumber} 
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0,10))} 
                placeholder="10-digit phone number"
              />
            </div>

            <div>
              <Label>Profile Photo</Label>
              <input 
                type="file" 
                accept="image/*" 
                className="block w-full text-sm text-muted-foreground
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:text-sm file:font-semibold
                  file:bg-primary file:text-primary-foreground
                  hover:file:bg-primary/90
                  cursor-pointer" 
                onChange={(e) => {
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
                }} 
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button onClick={handleSave}>Save Changes</Button>
              <Button variant="outline" onClick={() => navigate('/profile')}>Cancel</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
