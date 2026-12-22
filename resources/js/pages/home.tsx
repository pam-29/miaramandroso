import ProjectCard, { Projet } from '@/components/ProjectCard';
import { Navbar } from '@/components/Navbar';

export default function Home({ projet }: Readonly<{ projet: Projet }>) {
    return (
        <div>
            <Navbar></Navbar>

            <section>
                <div className="details-section">
                    <div>
                        <p className="title-project">
                            Projet actuel - campagne maïs 2026/2027
                        </p>
                        <h1>
                            Achetez du stock de maïs au{' '}
                            <span style={{ color: '#FFA35C' }}>
                                prix grossiste
                            </span>
                        </h1>
                        <p>
                            Verrouillez votre volume aujourd'hui à 1 400 Ar/kg,
                            revendez à{' '}
                            <span style={{ color: '#FFA35C' }}>
                                1 550 Ar/kg
                            </span>{' '}
                            à la récolte. Paiement USSD. Contrat notarié. Compte
                            séquestre.
                        </p>

                        <div className="details-button">
                            <a href="#simulateur" className="button-achat">
                                Simuler mon achat{' '}
                                <img src="/images/arrow.svg" alt="flèche" />
                            </a>
                            <a href="#home" className="button-interdependance">
                                <img src="/images/link.svg" alt="lien" />
                                Interdépendances
                            </a>
                        </div>
                    </div>

                    <div className="projet-section">
                        <p style={{ color: '#FFA35C', paddingBottom: '10px' }}>
                            Indicateurs &bull; campagne en cours
                        </p>
                        <ProjectCard projet={projet} />
                    </div>
                </div>

                <p className="quote">
                    « Née au cœur d'un champ de maïs, notre plateforme prolonge
                    la tradition du{' '}
                    <span style={{ fontWeight: 'bold', color: '#FFA35C' }}>
                        tolotanana
                    </span>{' '}
                    et du{' '}
                    <span style={{ fontWeight: 'bold', color: '#FFA35C' }}>
                        fifanampiana
                    </span>{' '}
                    en transformant l'entraide ancestrale malgache en un moteur
                    collectif où chaque soutien permet de cultiver la terre et
                    de partager la récolte de demain. »
                </p>
            </section>
        </div>
    );
}
