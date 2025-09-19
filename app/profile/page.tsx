import { UserProfile } from "@/components/user-profile"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">User Profile</h1>
          <p className="text-lg text-muted-foreground">Manage your account settings and preferences</p>
        </div>
        <UserProfile />
      </div>
    </div>
  )
}
