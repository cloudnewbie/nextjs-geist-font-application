'use client'

import { Card } from '@/components/ui/card'

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto p-6 space-y-16">
      <section className="text-center">
        <h1 className="text-4xl font-bold mb-4">Disaster Recovery for Databricks on AWS</h1>
        <p className="text-lg max-w-3xl mx-auto">
          Ensuring business continuity with robust disaster recovery solutions. Achieve RPO of 8 hours and RTO less than 48 hours.
        </p>
      </section>

      <section>
        <Card className="p-6 bg-white text-black rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Recovery Objectives</h2>
          <p className="mb-2">
            <strong>Recovery Point Objective (RPO):</strong> 8 hours - Maximum acceptable amount of data loss measured in time.
          </p>
          <p>
            <strong>Recovery Time Objective (RTO):</strong> Less than 48 hours - Maximum acceptable downtime after a disaster.
          </p>
        </Card>
      </section>

      <section>
        <Card className="p-6 bg-white text-black rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Data Governance with Collibra</h2>
          <p>
            Collibra provides comprehensive data governance capabilities to ensure data quality, compliance, and stewardship across your Databricks environment.
          </p>
        </Card>
      </section>

      <section>
        <Card className="p-6 bg-white text-black rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Data Sensitivity with Immuta</h2>
          <p>
            Immuta enables dynamic data access control and privacy enforcement, helping you manage sensitive data securely in your disaster recovery setup.
          </p>
        </Card>
      </section>
    </main>
  )
}
