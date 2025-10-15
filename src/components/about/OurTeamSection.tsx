import Image from 'next/image'
import Link from 'next/link'

interface TeamData {
    title?: string
    shortDescription?: string
    cta?: string
    image?: string
    altText?: string
}

interface OurTeamSectionProps {
    data: TeamData
}

export default function OurTeamSection({ data }: OurTeamSectionProps) {
    if (!data) {
        return null;
    }
    return (
        <section className="py-10 md:py-20 bg-soft-gold">
            <div className="container">
                <div className="text-center  2xl:max-w-5xl 4xl:max-w-6xl mx-auto pb-4">
                    <h2 className="sec-title">{data.title}</h2>
                    <div className="sec-details" dangerouslySetInnerHTML={{ __html: data.shortDescription || '' }} />
                </div>


                <div className="text-center">
                    <Link
                        href="#"
                        className="site_btn hover:border-btn border-2"
                    >
                        {data.cta}
                    </Link>
                </div>

                <div className="pt-8 md:pt-15">
                    {data.image && (
                        <Image
                            src={data.image || '/assets/images/our_team.jpg'}
                            alt={data.title || 'our_team'}
                            width={800}
                            height={450}
                            className="mx-auto border-4 border-btn rounded-3xl"
                        />
                    )}
                </div>
            </div>
        </section>
    )
}