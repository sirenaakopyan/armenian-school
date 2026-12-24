import React from 'react';
import styled from 'styled-components';

const Figure = styled.figure`
  margin: 20px 0 24px;
  padding: 22px 24px 20px;
  background: #f9f8f6;
  border: 1px solid #ece8df;
  border-radius: 12px;
  white-space: normal;
  line-height: 1.35;

  @media screen and (max-width: 768px) {
    padding: 18px;
  }
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
  color: #64748b;
  font-size: 0.85rem;

  b {
    color: #1e2a4a;
    font-size: 1.5rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
  }
`;

const Track = styled.div`
  height: 14px;
  margin-top: 12px;
  background: #dfe3ea;
  border-radius: 7px;
  overflow: hidden;
`;

const Fill = styled.div`
  height: 100%;
  background: #c8963e;
  border-radius: 7px;
`;

const SeatProgress = ({ filled, total }) => {
  const percent = `${((filled / total) * 100).toFixed(1)}%`;

  return (
    <Figure>
      <Row>
        <span>
          <b>{filled}</b> of {total} seats committed
        </span>
        <span>{percent} of goal</span>
      </Row>
      <Track aria-hidden='true'>
        <Fill style={{ width: percent }} />
      </Track>
    </Figure>
  );
};

export default SeatProgress;
