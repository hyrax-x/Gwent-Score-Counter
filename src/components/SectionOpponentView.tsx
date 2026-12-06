import "./SectionOpponentView.css";

const SectionOpponentView = ({
  opponentView,
  scoreTotal,
  scoreMelee,
  scoreRange,
  scoreSiege,
}: {
  opponentView: boolean;
  scoreTotal: number;
  scoreMelee: number;
  scoreRange: number;
  scoreSiege: number;
}) => {
  return (
    <>
      {opponentView && (
        <section className="opponent-score" aria-label="Opponent score">
          <div>
            <span>TOTAL STRENGTH</span>
            <strong className="text-score-32">{scoreTotal}</strong>
          </div>
          <i />
          <div>
            <span>MELEE</span>
            <b className="text-score-24">{scoreMelee}</b>
          </div>
          <div>
            <span>RANGE</span>
            <b className="text-score-24">{scoreRange}</b>
          </div>
          <div>
            <span>SIEGE</span>
            <b className="text-score-24">{scoreSiege}</b>
          </div>
        </section>
      )}
    </>
  );
};

export default SectionOpponentView;
