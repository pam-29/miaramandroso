import '../../css/projectCard.css';

export type Projet = {
    id: number;
    name: string;
    area: number;
    money_collected: number;
    funding_goal: number;
    purchase_price_per_kilo: number;
    harvest_price_per_kilo: number;
    funding_deadline: string;
};

function daysRemaining(funding_deadline: string): number {
    const dayDate = Date.now();
    const deadline = new Date(funding_deadline).getTime();

    const msLeft = deadline - dayDate;
    const daysLeft = msLeft / (1000 * 60 * 60 * 24);

    return Math.ceil(daysLeft);
}

function fundingPercentage(
    money_collected: number,
    funding_goal: number,
): number {
    if (funding_goal <= 0) {
        return 0;
    }

    const percentage = Math.floor((money_collected * 100) / funding_goal);

    return Math.min(percentage, 100);
}

function formatAmount(amount: number): string {
    if (amount >= 1000000) {
        const amountDivided = amount / 1000000;
        return Number(amountDivided.toFixed(1)) + 'M';
    } else if (amount >= 1000) {
        const amountDivided = amount / 1000;
        return Number(amountDivided.toFixed(1)) + 'K';
    } else {
        return amount.toFixed(0);
    }
}

function formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR', {
        month: 'long',
        year: 'numeric',
    });
}

export default function ProjectCard({ projet }: Readonly<{ projet: Projet }>) {
    const daysLeft = daysRemaining(projet.funding_deadline);
    const percentage = fundingPercentage(
        projet.money_collected,
        projet.funding_goal,
    );

    return (
        <div>
            <div className="project-card">
                <div className="card">
                    <p className="card-title">Surface</p>
                    <p>{projet.area}ha</p>
                    <p className="card-text">3 parcelles GPS</p>
                </div>

                <div className="card">
                    <p className="card-title">Financement</p>
                    <p>{percentage} %</p>
                    <p className="card-text">
                        {formatAmount(projet.money_collected)} Ar collectés
                        &bull; objectif {formatAmount(projet.funding_goal)} Ar
                    </p>
                </div>

                {/* Meteo */}

                <div className="card">
                    <p className="card-title">Date de récolte</p>
                    {daysLeft <= 0 ? (
                        <p>
                            La date limite est passée mais vous pouvez toujours
                            contribuer
                        </p>
                    ) : (
                        <p>{daysLeft} jours</p>
                    )}
                    <p className="card-text">
                        {formatDate(projet.funding_deadline)}
                    </p>
                </div>
            </div>

            <div className="percentage-section">
                <div>
                    <p className="card-title">
                        Taux de financement de la campagne
                    </p>
                    <p style={{ color: '#FFA35C' }}>{percentage} %</p>
                </div>

                <div className="outerBoxPercentage">
                    <div
                        style={{ width: `${percentage}%` }}
                        className="innerBoxPercentage"
                    ></div>
                </div>
                <p className="card-text">
                    {projet.money_collected} Ar collectés &bull; objectif{' '}
                    {projet.funding_goal} Ar
                </p>
            </div>
        </div>
    );
}
