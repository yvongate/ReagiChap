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

                {/* Offre Beta uniquement visible pour validation Chrome Web Store */}
                <div className="mt-8 flex justify-center md:mt-20 max-w-6xl mx-auto">
                    {/*
                    ====================================================================
                    OFFRE GRATUIT - Commentée temporairement pour validation Chrome
                    ====================================================================
                    <Card className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="font-medium">Gratuit</CardTitle>
                            <span className="my-3 block text-2xl font-semibold">0 FCFA</span>
                            <CardDescription className="text-sm">Pour découvrir</CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <hr className="border-dashed" />

                            <ul className="list-outside space-y-3 text-sm">
                                {['10 commentaires par mois', '3 types de commentaires', '10 régénérations par mois'].map((item, index) => (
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
                                disabled
                                className="w-full">
                                <span>Pas encore disponible</span>
                            </Button>
                        </CardFooter>
                    </Card>
                    */}

                    <Card className="relative max-w-md w-full">
                        <span className="bg-gradient-to-br absolute inset-x-0 -top-3 mx-auto flex h-6 w-fit items-center rounded-full from-green-500 to-emerald-500 px-3 py-1 text-xs font-medium text-white ring-1 ring-inset ring-white/20 ring-offset-1 ring-offset-gray-950/5">Phase Beta</span>

                        <div className="flex flex-col">
                            <CardHeader>
                                <CardTitle className="font-medium">Beta Gratuite</CardTitle>
                                <span className="my-3 block text-2xl font-semibold">0 FCFA</span>
                                <CardDescription className="text-sm">Si vous voyez ça, nous sommes en phase beta !</CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-4">
                                <hr className="border-dashed" />
                                <ul className="list-outside space-y-3 text-sm">
                                    {['15 commentaires par jour', '3 types de commentaires','15 régénérations par jour', 'Accès anticipé'].map((item, index) => (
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
                                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                                    <Link href="https://chromewebstore.google.com/detail/reagichap/gnaaogmhojinmingeojkhjhbmilnophj">Installer Reagichap</Link>
                                </Button>
                            </CardFooter>
                        </div>
                    </Card>

                    {/*
                    ====================================================================
                    OFFRE PRO - Commentée temporairement pour validation Chrome
                    ====================================================================
                    <Card className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="font-medium">Pro</CardTitle>
                            <span className="my-3 block text-2xl font-semibold">7 000 FCFA</span>
                            <CardDescription className="text-sm">3 mois - Pour les actifs</CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <hr className="border-dashed" />
                            <ul className="list-outside space-y-3 text-sm">
                                {['3000 commentaires / 3 mois', '3 types de commentaires','3000 régénérations / 3 mois', 'Support prioritaire', 'Accès anticipé aux nouvelles fonctionnalités'].map((item, index) => (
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
                                disabled
                                className="w-full">
                                <span>Pas encore disponible</span>
                            </Button>
                        </CardFooter>
                    </Card>
                    */}
                </div>
            </div>
        </section>
    )
}
