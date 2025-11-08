'use client'

import { Card, CardContent, CardHeader, CardTitle, Button } from "@msebhosoc/ui"

export default function ExportData() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Export Data</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4">Export your data here.</p>
        <Button>Export Now</Button>
      </CardContent>
    </Card>
  )
}