function Profile() {
  return (
    <div className="p-8">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            MR
          </div>

          <div>
            <h1 className="text-3xl font-bold">
              Meghana Reddy
            </h1>

            <p className="text-gray-600">
              Frontend Developer
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <p><strong>Employee ID:</strong> EMP001</p>
          <p><strong>Email:</strong> meghana@company.com</p>
          <p><strong>Department:</strong> Engineering</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
          <p><strong>Location:</strong> Hyderabad</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;