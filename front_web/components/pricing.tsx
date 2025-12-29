import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Check } from 'lucide-react'

export default function Pricing() {
    return (
        <section className="py-16 md:py-32">
            <div className="mx-auto max-w-6xl px-6">
                <div className="mx-auto max-w-2xl space-y-6 text-center">
                    <h1 className="text-center text-4xl font-semibold lg:text-5xl text-slate-900">Tarifs adaptés à vos besoins</h1>
                    <p className="text-slate-600">Commencez gratuitement et passez à un forfait premium pour développer votre réseau sans limites</p>
                </div>

                <div className="mt-8 grid gap-6 md:mt-20 md:grid-cols-2 max-w-4xl mx-auto">
                    <Card className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="font-medium">Gratuit</CardTitle>
                            <span className="my-3 block text-2xl font-semibold">0 FCFA / mois</span>
                            <CardDescription className="text-sm">Pour découvrir</CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <hr className="border-dashed" />

                            <ul className="list-outside space-y-3 text-sm">
                                {['10 commentaires par mois', '3 types de commentaires', '10 régénérations de commentaires par mois'].map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-center gap-2">
                                        <Check className="size-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>

                        <CardFooter className="mt-auto">
                            <Button
                                asChild
                                variant="outline"
                                className="w-full">
                                <Link href="">Installer Reagichap</Link>
                            </Button>
                        </CardFooter>
                    </Card>

                    <Card className="relative">
                        <span className="bg-gradient-to-br absolute inset-x-0 -top-3 mx-auto flex h-6 w-fit items-center rounded-full from-blue-500 to-cyan-500 px-3 py-1 text-xs font-medium text-white ring-1 ring-inset ring-white/20 ring-offset-1 ring-offset-gray-950/5">Populaire</span>

                        <div className="flex flex-col">
                            <CardHeader>
                                <CardTitle className="font-medium">Pro</CardTitle>
                                <span className="my-3 block text-2xl font-semibold">2500 FCFA / mois</span>
                                <CardDescription className="text-sm">Pour les actifs</CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-4">
                                <hr className="border-dashed" />
                                <ul className="list-outside space-y-3 text-sm">
                                    {['1000 commentaires par mois', '3 types de commentaires','1000 régénérations de commentaires par mois', 'Support prioritaire', 'Accès anticipé aux nouvelles fonctionnalités'].map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-center gap-2">
                                            <Check className="size-3" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>

                            <CardFooter>
                                <Button
                                    asChild
                                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                                    <Link href="">Installer Reagichap</Link>
                                </Button>
                            </CardFooter>
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    )
}
