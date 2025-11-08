'use client'

import { useState } from 'react'
import { Card, CardContent, Button, Input } from "@msebhosoc/ui"
import { useAuth } from '@msebhosoc/lib/AuthProvider'
import { Edit, Save, X } from 'lucide-react'

export default function UserProfile() {
  const { user, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  
  // This initialization is fine
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    date_of_birth: user?.date_of_birth || '',
    national_id: user?.national_id || ''
  })

  const handleSave = async () => {
    if (!user) return
    
    setLoading(true)

    // --- THIS IS THE FIX ---
    // 1. Create a clean data object to send to Supabase
    //    We check for empty strings ("") and convert them to null.
    const updateData = {
      ...formData,
      phone: formData.phone || null,
      address: formData.address || null,
      date_of_birth: formData.date_of_birth || null,
      national_id: formData.national_id || null
    };
    // --- END OF FIX ---

    try {
      // 2. Send the *clean* updateData object, not the raw formData
      const { error } = await updateProfile(updateData)
      if (error) throw error
      setIsEditing(false)
    } catch (error) {
      console.error('Error updating profile:', (error as any).message || String(error))
      alert('Error updating profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData({
      full_name: user?.full_name || '',
      phone: user?.phone || '',
      address: user?.address || '',
      date_of_birth: user?.date_of_birth || '',
      national_id: user?.national_id || ''
    })
    setIsEditing(false)
  }

  if (!user) return null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#435c1a]">Member Profile</h1>
        {!isEditing ? (
          <Button 
            onClick={() => setIsEditing(true)}
            className="bg-[#fe7b13] hover:bg-[#e56a00] text-white"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        ) : (
          <div className="flex space-x-2">
            <Button 
              onClick={handleSave}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
            <Button 
              onClick={handleCancel}
              variant="outline"
              className="text-gray-600 border-gray-300"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        )}
      </div>

      {/* Profile Header */}
      <Card className="border-[#435c1a]">
        <CardContent className="p-6">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-[#435c1a] rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
              {user.full_name?.charAt(0) || 'M'}
            </div>
            <h2 className="text-2xl font-bold text-[#435c1a]">{user.full_name}</h2>
            <p className="text-gray-600">Active Member</p>
            <p className="text-sm text-gray-500">Member ID: {user.member_id}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Change Password */}
            <Button className="bg-[#435c1a] hover:bg-[#384f15] text-white h-12">
              Change Password
            </Button>
            <Button className="bg-[#fe7b13] hover:bg-[#e56a00] text-white h-12">
              Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <Card className="border-[#435c1a]">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Personal Information</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                {isEditing ? (
                  <Input
                    value={formData.full_name}
                    onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                    className="w-full"
                  />
                ) : (
                  <p className="text-gray-900 p-2 bg-gray-50 rounded border">{user.full_name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                {isEditing ? (
                  <Input
                    type="date"
                    value={formData.date_of_birth || ''} // Handle null from server
                    onChange={(e) => setFormData({...formData, date_of_birth: e.target.value})}
                    className="w-full"
                  />
                ) : (
                  <p className="text-gray-900 p-2 bg-gray-50 rounded border">
                    {user.date_of_birth ? new Date(user.date_of_birth).toLocaleDateString('en-CA') : 'Not set'}
                  </p>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">National ID</label>
              {isEditing ? (
                  <Input
                    value={formData.national_id || ''} // Handle null from server
                    onChange={(e) => setFormData({...formData, national_id: e.target.value})}
                    className="w-full"
                  />
              ) : (
                <p className="text-gray-900 p-2 bg-gray-50 rounded border">
                  {user.national_id ? '••••' + user.national_id.slice(-4) : 'Not set'}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card className="border-[#435c1a]">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Contact Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <p className="text-gray-900 p-2 bg-gray-50 rounded border">{user.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              {isEditing ? (
                <Input
                  value={formData.phone || ''} // Handle null from server
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full"
                />
              ) : (
                <p className="text-gray-900 p-2 bg-gray-50 rounded border">{user.phone || 'Not set'}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Address */}
      <Card className="border-[#435c1a]">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Address</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Residential Address</label>
              {isEditing ? (
                <textarea
                  value={formData.address || ''} // Handle null from server
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full border rounded px-3 py-2 min-h-20"
                  rows={3}
                />
              ) : (
                <p className="text-gray-900 p-2 bg-gray-50 rounded border whitespace-pre-line">
                  {user.address || 'Not set'}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mailing Address</label>
              <p className="text-gray-900 p-2 bg-gray-50 rounded border">
                Same as residential address
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
