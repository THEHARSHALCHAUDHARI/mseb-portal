'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Button,
  Input,
  Label,
  Switch,
  Textarea
} from '@msebhosoc/ui'
import { Save, X } from 'lucide-react'

export default function SettingsPage() {
  const [generalSettings, setGeneralSettings] = useState({
    societyName: 'MSEB Employees Credit Society',
    contactEmail: 'contact@mseb-credit-society.com',
    societyAddress: '123 Financial Avenue, Banking District, Mumbai, Maharashtra, 400001'
  })

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    sessionTimeout: '30'
  })

  const [maintenanceSettings, setMaintenanceSettings] = useState({
    maintenanceMode: false,
    maintenanceMessage: 'The system is currently down for scheduled maintenance. We expect to be back online shortly. Thank you for your patience.'
  })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">System Settings</h1>
        <p className="text-gray-600 mt-2">
          Configure system-wide settings and preferences.
        </p>
      </div>

      {/* General Settings */}
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
          <CardDescription>
            Manage basic society and system information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label htmlFor="societyName">Society Name</Label>
              <Input
                id="societyName"
                value={generalSettings.societyName}
                onChange={(e) => setGeneralSettings(prev => ({
                  ...prev,
                  societyName: e.target.value
                }))}
              />
            </div>
            <div>
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={generalSettings.contactEmail}
                onChange={(e) => setGeneralSettings(prev => ({
                  ...prev,
                  contactEmail: e.target.value
                }))}
              />
            </div>
            <div>
              <Label htmlFor="societyAddress">Society Address</Label>
              <Textarea
                id="societyAddress"
                value={generalSettings.societyAddress}
                onChange={(e) => setGeneralSettings(prev => ({
                  ...prev,
                  societyAddress: e.target.value
                }))}
                rows={3}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
          <CardDescription>
            Configure password policies and access control.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="twoFactorAuth" className="text-base">
                Enable Two-Factor Authentication
              </Label>
              <p className="text-sm text-gray-600">
                Require a second verification step for all users.
              </p>
            </div>
            <Switch
              id="twoFactorAuth"
              checked={securitySettings.twoFactorAuth}
              onCheckedChange={(checked) => setSecuritySettings(prev => ({
                ...prev,
                twoFactorAuth: checked
              }))}
            />
          </div>
          <div>
            <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
            <Input
              id="sessionTimeout"
              type="number"
              value={securitySettings.sessionTimeout}
              onChange={(e) => setSecuritySettings(prev => ({
                ...prev,
                sessionTimeout: e.target.value
              }))}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* System Maintenance */}
      <Card>
        <CardHeader>
          <CardTitle>System Maintenance</CardTitle>
          <CardDescription>
            Control system availability for maintenance.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="maintenanceMode" className="text-base">
                Enable Maintenance Mode
              </Label>
              <p className="text-sm text-gray-600">
                Users will see the maintenance message instead of the portal.
              </p>
            </div>
            <Switch
              id="maintenanceMode"
              checked={maintenanceSettings.maintenanceMode}
              onCheckedChange={(checked) => setMaintenanceSettings(prev => ({
                ...prev,
                maintenanceMode: checked
              }))}
            />
          </div>
          <div>
            <Label htmlFor="maintenanceMessage">Maintenance Message</Label>
            <Textarea
              id="maintenanceMessage"
              value={maintenanceSettings.maintenanceMessage}
              onChange={(e) => setMaintenanceSettings(prev => ({
                ...prev,
                maintenanceMessage: e.target.value
              }))}
              rows={4}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}