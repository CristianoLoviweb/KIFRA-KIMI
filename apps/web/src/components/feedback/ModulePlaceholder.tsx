import { Construction } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ModulePlaceholderProps {
  title: string
}

export function ModulePlaceholder({ title }: ModulePlaceholderProps) {
  return (
    <section className="flex w-full items-center justify-center py-10">
      <Card className="w-full max-w-2xl text-center">
        <CardHeader className="items-center">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Construction className="h-6 w-6" aria-hidden="true" />
          </div>
          <Badge variant="secondary">Estrutura da plataforma</Badge>
          <CardTitle className="text-3xl">{title}</CardTitle>
          <CardDescription className="text-base font-medium text-foreground">
            Módulo em desenvolvimento.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            A navegação da plataforma já está disponível. As funcionalidades deste módulo serão implementadas em
            Sprints futuras, sempre após documentação e autorização.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
