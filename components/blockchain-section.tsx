import { Shield, CheckCircle, Users, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function BlockchainSection() {
  const blockchainFeatures = [
    {
      icon: Shield,
      title: "Secure Transactions",
      description: "Blockchain-enabled secure payments for all tourism services with complete transparency",
    },
    {
      icon: CheckCircle,
      title: "Guide Verification",
      description: "Digital certification and verification system for local guides and service providers",
    },
    {
      icon: Users,
      title: "Community Trust",
      description: "Decentralized review system ensuring authentic feedback from verified travelers",
    },
    {
      icon: Award,
      title: "Digital Certificates",
      description: "Blockchain-based certificates for local artisans and cultural experience providers",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-emerald-900 mb-4">Blockchain-Powered Trust & Security</h2>
          <p className="text-xl text-emerald-700 max-w-3xl mx-auto">
            Experience secure, transparent, and verified tourism services with our blockchain infrastructure
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blockchainFeatures.map((feature, index) => (
            <Card key={index} className="border-emerald-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-emerald-900 mb-3">{feature.title}</h3>
                <p className="text-emerald-700">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-emerald-900 mb-4">Verified Service Provider Network</h3>
              <p className="text-emerald-700 mb-6">
                All guides, homestays, and service providers are blockchain-verified, ensuring quality and authenticity
                for every tourist experience.
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">500+</div>
                  <div className="text-sm text-emerald-700">Verified Guides</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">200+</div>
                  <div className="text-sm text-emerald-700">Certified Homestays</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">1000+</div>
                  <div className="text-sm text-emerald-700">Trusted Artisans</div>
                </div>
              </div>
            </div>
            <div className="bg-emerald-50 rounded-xl p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span className="text-emerald-800">Identity Verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span className="text-emerald-800">Skill Certification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span className="text-emerald-800">Quality Assurance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span className="text-emerald-800">Transparent Reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
