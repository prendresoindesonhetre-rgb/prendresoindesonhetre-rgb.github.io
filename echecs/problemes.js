/* Problèmes tirés de vraies parties. Source : base de Lichess, domaine public (CC0). Une ligne : niveau|thèmes|dernier coup joué|position|solution */
const LZ_BRUT = `418|z1|c2b2|8/8/2p3p1/k1p2pP1/2Pp1P2/1P1P4/1K6/8 b - -|a5b4 b2a2 b4c3
467|Mh|e6d6|2Rn3k/pp1nr1p1/3r2B1/6qP/1P4p1/P5P1/5P2/5RK1 w - -|c8d8 e7e8 d8e8 d7f8 e8f8
486|Pq1|h6h5|8/8/8/6pp/PK4k1/1P6/8/8 w - -|a4a5 g4h4 a5a6 g5g4 a6a7 g4g3 a7a8q
499|M6|e6e7|7k/4PQ2/3p3p/2pP4/1p4PK/1P6/q7/8 b - -|a2h2
523|Pq1|a6b5|8/8/8/1K5p/PP4k1/8/8/8 b - -|h5h4 b5a5 h4h3 b4b5 h3h2 b5b6 h2h1q
532|Mh|e1e2|2b2rk1/p4ppp/3Qp3/4N3/P1Np4/3P4/2q1RPPP/2R3K1 b - -|c2c1 e2e1 c1e1
540|Mh|a5c7|1rb2r1k/1pq3pp/p7/5p2/1QBPp3/P3P3/5PPP/1R2K2R w K -|b4f8
550|M|h5g5|2r3k1/p5pp/3p4/3Pp1Q1/2r1bp2/6PR/PP3P1P/R5K1 b - -|c4c1 a1c1 c8c1
551|MA|h8h7|rq2nr2/pp2Nppk/8/2p1p3/8/4R3/PPP2PPP/R5K1 w - -|e3h3
566|Ms|b6a7|1k6/bppr2qp/p2pRn2/8/2NP4/2P2BP1/PP3PP1/4R1K1 w - -|e6e8 f6e8 e1e8 d7d8 e8d8
573|MsO|h7h5|1r4k1/p1p2p2/6p1/2pp2qp/2n5/2B5/4QPPP/4R1K1 w - -|e2e8 b8e8 e1e8 g8h7 e8h8
586|f|g2g6|5rk1/2p2ppp/p1N3r1/1p6/1P2Pn2/P4P2/7P/R4R1K w - -|c6e7 g8h8 e7g6
587|MhC7|d1d4|2r4k/p5pp/5p2/8/2rR4/8/Q5PP/2R4K b - -|c4c1 d4d1 c1d1
598|q1|f4e4|8/8/7p/2Kp1p2/pP2k3/2P5/1P5P/8 w - -|b4b5 f5f4 b5b6 f4f3 b6b7
601|Mh|f1e1|rn3r1k/p3b1pp/1pp2n2/4q3/6B1/1QN5/PP3PPP/R1B1R1K1 b - -|e5e1
601|M|c5f2|6k1/p4prp/Q7/3pq3/8/2P2RPP/PP3b1K/8 w - -|a6c8 e5e8 c8e8
601|M|h5g3|r1bq1rk1/pp1nppb1/3p3p/6N1/2PP4/2N3n1/PPQ1BPPP/R3K2R w KQ -|c2h7
601|f|f1c1|1k6/1ppR4/pr5p/4pp2/P2n4/1P6/5PB1/2R3K1 b - -|d4e2 g1f1 e2c1
602|MC|e4d5|k1nrr3/pp3ppp/2p1qb2/P2P4/5B2/2N2Q2/1PP2PPP/R3R1K1 b - -|e6e1 a1e1 e8e1
602|f|e1f1|r1b1k2r/pp3ppp/4p3/1P1n4/3P4/B4NP1/2P3P1/R2Q1K2 b kq -|d5e3 f1e1 e3d1
603|M|c1f1|6k1/1p3pp1/7p/1P1PnPq1/p4n2/P3Q2P/4B1P1/5R1K b - -|g5g2
603|M|d5c6|r3k1nr/1pBb1ppp/p1Pb4/4q3/4P3/8/PPP2PPP/RN1Q1RK1 b kq -|e5h2
603|e|f2f4|5r2/p3Npkp/6p1/1B6/5P1r/P3P1P1/1R2K3/8 b - -|h4h2 e2f3 h2b2
604|e7|d6c7|8/2q2k2/4p1p1/3p4/3P4/4PK2/2p5/7R w - -|h1h7 f7f6 h7c7 c2c1q c7c1
604|vP6|f3h3|8/8/p7/1p6/3p4/4p2Q/PP1k4/5K2 b - -|e3e2 f1g2 e2e1q
605|M7|h6h7|8/3r3P/8/5Q2/8/kP1r4/P1R5/2K5 b - -|d3d1
605|M|d4f6|r1b2rk1/pp1ppp2/2n2qpQ/6N1/8/8/P3BPPP/R4RK1 w - -|h6h7
606|MO|d3a6|8/3r4/B4k1P/8/P3R3/1Pb5/2P3P1/1K6 b - -|d7d1 b1a2 d1a1
606|MO|g8h7|r7/3q1p1k/4nBp1/1p6/6R1/7K/1P5P/5R2 w - -|g4h4 h7g8 h4h8
606|MhC|d6c7|r1b2r1k/ppbp2pp/7q/8/6B1/2P1P1P1/PP1N3P/3R1RK1 w - -|f1f8
606|M|c8c4|3q1rk1/5pp1/p3p2p/3p1b2/1PrQn3/P5P1/1B2PPBP/R4RK1 w - -|d4g7
606|M|e4d3|8/p5k1/7p/1Pp4b/p1Pb4/P2B4/5p1P/5R1K b - -|h5f3
606|f|g6g8|6r1/p2k4/1p1P4/4p2P/4NbN1/1P3P2/P5K1/8 w - -|e4f6 d7d6 f6g8
607|MA|h8h7|r1b2r2/1p2N1pk/p4p2/4pP2/q7/5R2/P5PP/3R3K w - -|f3h3 a4h4 h3h4
608|MA|b2g2|8/1p5p/4N1pk/5n2/2P2K2/1P1R4/6rP/8 w - -|d3h3 f5h4 h3h4
608|MR|g8h8|3r3k/R6p/5Np1/8/2p2P2/P5P1/1r5P/5K2 w - -|a7h7
608|f|f8c8|2r3k1/p4ppp/2Nnp3/8/4p3/2P3P1/P4KP1/4R3 w - -|c6e7 g8f8 e7c8
609|Pq1|f4e5|8/8/2K2p2/4kp2/1P6/8/8/8 w - -|b4b5 f5f4 b5b6 f4f3 b6b7 f3f2 b7b8q
610|d|e2f3|2r2rk1/3R1ppp/p3p3/1p6/8/PPn1PB2/5PPP/2R3K1 b - -|c3e2 f3e2 c8c1
610|e3|b4c5|8/8/kr6/2K2R2/8/8/8/8 b - -|b6b5 c5d4 b5f5
611|MR|d8g8|6rk/1p5p/p4N1P/4p3/8/7K/P1r2p2/6R1 w - -|g1g8
611||d3c2|3r3k/p1pq2p1/1p5p/3rP3/5P2/P5P1/2Q4P/3R1RK1 b - -|d5d1 f1d1 d7d1 c2d1 d8d1
613|MsC|e8e7|6k1/p3rppp/1n2p3/3q4/8/P1Q1PP2/6PP/2R3K1 w - -|c3c8 b6c8 c1c8 d5d8 c8d8 e7e8 d8e8
614|MO|f1f5|4k3/7R/2r4p/1pNpBRp1/3P4/b1r5/P5PP/1K6 b - -|c3c1
614|M|a6b5|r6r/2p2ppp/1p1q1kn1/1p1Pp3/4P2P/2P2P2/P4P2/R1Q1K2R w KQ -|c1g5
614|M|d2e4|Q2bk1r1/p4pPp/1p2p3/2p5/q3N3/2P3Pb/PP3P1P/R1B3K1 b - -|a4d1
615|MO|f7g7|1R6/6r1/3p3k/2bP3p/1p3p1P/4pP2/2B1K3/8 w - -|b8h8 g7h7 h8h7
615|MR|e8f8|5r1k/np1R3p/5Np1/pP6/r7/8/2P2KPP/7R w - -|d7h7
615|P|g8g4|8/8/8/2K5/2P2kRp/8/8/8 b - -|f4g4 c5b6 h4h3 c4c5 h3h2 c5c6 h2h1q
615|f|f4c4|6k1/5p1p/6p1/P1bn4/2R5/8/2P3PP/5K2 b - -|d5e3 f1e2 e3c4
616|MR|a8f8|5r1k/3R3p/p2p1Np1/3P4/1pn5/7P/7K/8 w - -|d7h7
616|Mh|g5f6|r1b2bk1/pp1n1p1p/2p2B1p/q7/3QN3/5B2/PPP2PPP/4R1K1 b - -|a5e1
616|M|c8c7|4qk2/1pQ3p1/8/3b4/8/4P3/7P/5BK1 b - -|e8e3
616|e3|e5e4|8/8/8/6R1/r3k3/8/5K2/8 w - -|g5g4 e4d5 g4a4
616|e3|f4f3|8/1p6/p7/P7/7R/r4k2/7K/8 w - -|h4h3 f3e4 h3a3
617|M|a4f4|8/8/1q5k/8/5R2/7P/4BPP1/5K2 b - -|b6b1 e2d1 b1d1
618|MR|f8g8|r2n2qk/1pbb1p2/p4N1p/4pP2/8/1PP3R1/P1B3PP/R6K w - -|g3g8
618|P|c1c4|8/4K3/4p3/4P3/2Rp4/3k4/8/8 b - -|d3c4 e7e6 d4d3 e6f7 d3d2 e5e6 d2d1q
618|f|a4a3|8/N1b4p/6p1/8/5p2/k4K2/P4P1P/8 w - -|a7b5 a3b2 b5c7
619|M3|b2f2|7k/R6p/5P2/3p4/4r1p1/1P1K4/P4r2/8 w - -|a7a8 e4e8 a8e8
619|MR|a8g8|6rk/p1p5/1p2pN1p/4P3/3n3r/8/PP6/1K4R1 w - -|g1g8
620|M3|e5e6|2r5/1R3pk1/4P1p1/6Kp/5P1P/5P2/8/8 b - -|c8c5 f4f5 c5f5
621|M|a8c8|2rqk2r/pp1bppbp/5np1/4N3/2QP4/8/PP3PPP/RNB1K2R w KQk -|c4f7
621|M|g2g3|rnb1k1nr/p2p1p2/2p1p3/4P3/2BPqPQ1/P1P3Pp/R2B3N/5RK1 b kq -|e4g2
622|M|d5c3|r2q1rk1/ppp2ppp/1n6/4P1P1/4Q3/2n5/PP4P1/R1B1K2R w KQ -|e4h7
622|M|f8f2|r5k1/3pn1pp/1pb1p3/p3Q3/2P5/7P/PB3rP1/3q1BK1 w - -|e5g7
622|e|c8c7|8/2qk4/p5R1/P7/4p3/4B2p/5P2/7K w - -|g6g7 d7c6 g7c7
622||c3f6|8/1p2q1k1/2b2Bp1/8/2P2P1Q/1P6/1K6/8 b - -|e7f6 h4f6 g7f6
623|MC3|e5e4|7k/R5pp/6r1/1P6/4p2P/5PPK/3r4/8 w - -|a7a8 d2d8 a8d8
623|MC|f8e7|7k/p3q1pp/5p2/8/5QP1/P1Nn4/1P5P/5K2 w - -|f4b8 e7d8 b8d8
623|MR|f4e3|5r1k/1p5p/p7/5p2/6p1/2N1Bn2/PPr5/R4R1K b - -|c2h2
623|M|f6d5|r2r2k1/p4ppp/1p2p3/2pn4/8/2QP3P/PPK1Bq2/4R1R1 w - -|c3g7
623|e|h1f1|8/pp2n3/3pk3/4pbQB/8/8/qPP5/2K2R2 b - -|a2a1 c1d2 a1f1
624|MC|d1d7|8/pr1R2N1/2p1P2p/2k5/6p1/8/P4PPP/6K1 b - -|b7b1 d7d1 b1d1
624|f|a1c1|4r1k1/5ppp/ppN5/8/3P4/P1n1P3/5PPP/2R3K1 b - -|c3e2 g1f1 e2c1
625|M|c5d4|2r2rk1/1bqnbpnp/p3p3/3p2P1/1pPp4/PP2PN2/1BQN1P2/2KR1B1R w - -|c2h7
625|d|e8d8|3r1k2/2p2pp1/1p5p/p7/3Nn3/1PPR2PP/P4P2/5K2 w - -|d4e6 f7e6 d3d8
625|e|c8b7|8/1k2r3/1P6/R5N1/P1KP4/7p/7r/8 w - -|a5a7 b7b6 a7e7
625|h|e7d7|8/3R4/p2k4/4N2p/KP5P/2rr2P1/P4P2/8 b - -|d6e5 d7d3 c3d3
626|MB|b2c3|5b1r/pp3kp1/5p2/4pb1p/8/2P1B2P/P2N1PP1/2KRR3 b - -|f8a3
626|MC|e1e6|5kr1/5p2/b3RB1p/p2p4/Pp1P4/5QR1/1Pr2PPP/6K1 b - -|c2c1 f3d1 c1d1 e6e1 d1e1
626|Mh|e2c1|5rk1/p2nppbp/3p2p1/2pP4/P1q1PP2/1RN5/3Q2PP/2N2R1K b - -|c4f1
626|M|f6e4|2r5/5pkp/R3p1p1/1p2P3/3bN3/PB6/1P3PPP/6K1 b - -|c8c1 b3d1 c1d1
626|f|d1c1|5k2/pp4pp/5p2/3p1P2/3P3P/1P4n1/P7/2R3K1 b - -|g3e2 g1f2 e2c1
627|MO|g2h2|4r2k/1Q4pp/p3P3/5p2/P1B2b2/1P2pP2/3r3R/6RK b - -|d2h2
628|M7|b2b1q|6k1/R6p/5Kp1/2r5/8/8/8/1q6 w - -|a7a8 b1b8 a8b8 c5c8 b8c8
628|f|a3a4|8/3k3p/1b2n1p1/8/PP3P2/1K4P1/4R2P/8 b - -|e6d4 b3c4 d4e2
628|f|d5d7|8/1npQ1p2/1k6/1p6/5P2/1K6/1B6/8 b - -|b7c5 b3a3 c5d7
628|f|d7d8q|3Q4/1k2K2p/6p1/1p2np2/8/1P5P/5PP1/8 b - -|e5c6 e7f6 c6d8
628|vd|f6f5|3r4/5k2/2n5/4ppp1/7p/2PNK2P/2PR2P1/8 w - -|d3e5 c6e5 d2d8
629|MC|e1e4|5k2/pp3p2/3p1P1b/3N4/4R2r/8/PPP2R2/1K6 b - -|h4h1 f2f1 h1f1 e4e1 f1e1
629|M|a6c7|3r2k1/p1n1qppp/2p5/3p4/3P4/P2Q4/1P3PPP/1B1R2K1 w - -|d3h7 g8f8 h7h8
629|e|b2b3|2k5/p1p4p/1p3Np1/8/8/1P6/P6r/R4K2 b - -|h2h1 f1e2 h1a1
630|M|c8a6|r4rk1/p3bppp/b1q1p3/3p2N1/7P/P1BQ4/1P3PP1/R4RK1 w - -|d3h7
630|M|f3d4|r4rk1/pp3pp1/2pp1qp1/8/3NP1n1/1B6/PPP2P2/R2QK2R b KQ -|f6f2
631|MC|d8d1|2b3k1/p1b2ppp/8/8/2N3P1/7K/PP6/3rR3 w - -|e1e8
631|MhC|e4d2|4r2k/p5pp/1b6/1p6/1P3q2/3P4/1P1nR3/R2K4 w - -|e2e8 f4f8 e8f8
631|e3|a7b6|2k2r2/1p4p1/1p6/3r4/6p1/2K1P1P1/R4P1P/7R w - -|a2a8 c8d7 a8f8
631|e3|e7a7|3k3r/R4K2/1p6/3p4/3P2p1/2P5/PP4P1/8 b - -|h8h7 f7e6 h7a7
632|Mh|b3a3|6k1/1p2rpp1/1ppN4/4P2p/3PR1qb/Q7/5PPP/3R2K1 b - -|g4d1 e4e1 d1e1
632|Mh|c4c5|6k1/4np1p/pR1N4/q1P5/4Pp2/8/5PPP/4R1K1 b - -|a5e1
632|MsC|a7c5|5r1k/7p/5qp1/2QBp3/2P5/1P2P3/P4PPP/3R2K1 b - -|f6f2 g1h1 f2f1 d1f1 f8f1
632|Ms|a5h5|4rrk1/pp4p1/3bq3/7R/2Pp3Q/7P/PP3PP1/2BR2K1 b - -|e6e1 d1e1 e8e1
632|h|e6g6|3q4/6kp/p2p2R1/1p4N1/2r2p1Q/P6P/5PPK/8 b - -|g7g6 h4h7 g6g5
633|M|d2c4|4rrk1/ppp3p1/2pb3p/5p2/2NP4/2RqBQ1P/PP2RPP1/6K1 b - -|d3d1 e2e1 d1e1
634|M2|c2a1|r1bqkb1r/p1p1pppp/8/1N1P4/Q1Pn4/8/PP3PPP/n1BK1BNR w kq -|b5d6
635|M7|g7g8q|6QR/8/5k1K/8/1p6/1P1r4/P7/8 b - -|d3h3
635|M|d6b8|Qbkr3r/3q1pp1/p5p1/3pB3/3P4/2P5/P4PPP/4K2R w K -|a8b8
635|M|g3g4|4b1k1/p7/2p1p3/4P1p1/3P1pK1/P1R2P1N/1r4PP/8 b - -|b2g2
635|M|g8f8|4kr2/pp1bn3/2p1p1N1/3pP3/6q1/3B4/PPP4P/5R1K w - -|f1f8
636|MO|e8c8|1kr2r2/pp4pp/3q4/8/n5B1/8/1PQ2PPP/2R3K1 w - -|c2c8 f8c8 c1c8
636|Mh|b2b4|3r1rk1/p4ppp/qp2p3/n1b1P3/1P2QP2/2N3P1/P6P/R1B2R1K b - -|a6f1
636|Ms|g4h5|r6k/ppp4p/3b2R1/7Q/3Pr2N/2P1q2P/PP4P1/R6K b - -|e3e1 a1e1 e4e1
636|f|f6g5|3r4/pp6/7N/1PK3kP/P1P2p2/8/6P1/8 w - -|h6f7 g5g4 f7d8
637|MA|a4a5|1B6/8/4k3/KR1n4/8/6P1/1P6/4r3 b - -|e1a1
637|ME|e1g1|r1bk1b1r/pppp2pp/8/4n1N1/6n1/1B1P4/PP4PP/RNBQ2RK b - -|g4f2
638|M7|g8f8|5k2/5p2/5P1R/6R1/1P4P1/8/6PK/q3r3 w - -|h6h8
638|MC|g1h1|5rk1/7p/2R3p1/3p4/1P3q2/P3b3/6PP/3Q1R1K b - -|f4f1 d1f1 f8f1
638|Mh|f2h2|2r2rk1/pp3pp1/3p4/3Pp3/4P2p/1PN4q/1PPQ3R/5R1K b - -|h3f1
638|e|e6d5|4k2r/p4pp1/1p6/3p1n1p/8/2R3PP/P4P2/4K3 w k -|c3c8 e8d7 c8h8
638|f|d2a5|5rk1/5ppp/8/B3p3/P2nP3/1p5P/6P1/1BR3K1 b - -|d4e2 g1f2 e2c1
639|Mh|e6f5|rn2r1k1/ppq2p1p/6pB/3P1b2/4Q3/3B4/P5PP/R4RK1 w - -|e4e8
639|M|h7g6|r1bqkb1r/pppnp3/2np2p1/P3p2Q/2PP4/8/1P3PPP/RNB1K1NR w KQkq -|h5g6
640|e|e1c2|8/5b2/p3k2p/6p1/4K1P1/P7/2N2P2/8 b - -|f7g6 e4e3 g6c2
641|M2|d7b6|r1bqkb1r/4pppp/1n3n2/pN4B1/Q1pP4/4P3/1P3PPP/R3KBNR w KQkq -|b5d6
641|ME|f8g8|r5rk/pbq1b1pp/2p2p1N/2p5/3PpP2/4P3/PP1B2PP/R4RK1 w - -|h6f7
641|Mc|f1f2|rnbk3r/pppp1Bpp/8/2b1q3/8/3P1Q2/PPP2RPP/RNB3K1 b - -|e5e1
641|M|c4b3|2kr1bnr/1pp2pp1/p5p1/3P4/7q/1BN1B3/PP3PPP/R2Q1RK1 b - -|h4h2
641|M|f7d6|2bB4/k7/1R1N4/2pP4/1pP1B3/1PbK4/q2N4/8 b - -|a2d2
641|M|f7d7|6k1/3R4/1P6/3pPp1B/3P1Pp1/r2n2B1/6PP/6K1 b - -|a3a1 g3e1 a1e1
641|M|g7f8|5k2/5p2/5P2/6PK/2r2b2/8/8/3R4 w - -|d1d8
641|M|h7g6|r2qkb1r/pp2p3/1np1Pppn/3p4/3P4/3B3P/PPP2PP1/RNB1K2R w KQkq -|d3g6 h6f7 g6f7
641|e3|d5d4|4R3/8/p7/1p3k2/3p4/8/PPP2r2/2K5 w - -|e8f8 f5e4 f8f2
641|e|e1a1|5k2/p4ppp/8/P7/5P2/6P1/6Nr/R4K2 b - -|h2h1 f1f2 h1a1
641|f|e3g1|8/7p/1p6/1k3p2/pP1K1P2/P5P1/7n/6B1 b - -|h2f3 d4d5 f3g1
642|M|d7b5|rn1qkb1r/p4ppp/4p3/1b2N3/4n3/5Q2/3P1PPP/RNB2RK1 w kq -|f3f7
642|e3|g2f1|7r/1p4k1/p1p5/3p4/3Pp1p1/1P2P1P1/1P3P2/R4K2 b - -|h8h1 f1e2 h1a1
642|f|b5c4|6k1/p4pp1/2N4p/2pr4/2p5/1P5P/P4KP1/8 w - -|c6e7 g8f8 e7d5
642|f|c8f5|r2r2k1/1p4p1/p2P1pNp/5b2/8/8/P4PPP/R2R2K1 w - -|g6e7 g8f7 e7f5
642|f|h8h3|8/pp6/2p3k1/3p4/3P2P1/7r/PPPKN3/8 w - -|e2f4 g6g5 f4h3
643|MC|e4f3|6k1/3q1ppp/2p2p2/1pP5/1P1P1bP1/Q4b1P/5r2/K2B3R w - -|a3a8 f4b8 a8b8 d7c8 b8c8
643|MC|e7e3|2b4k/2r3pp/p4p2/1p6/8/P3q1P1/1P3PBP/3R2K1 w - -|d1d8 e3e8 d8e8
643|M|b1d2|r1b1k1r1/pp3p1p/1b1p3Q/8/2B1q3/2P5/P2N1PPP/R4RK1 b q -|e4g2
644|ME|e8g8|2r3rk/p5pp/4pn2/4Nn2/q1PP4/B6P/4RPP1/3R2K1 w - -|e5f7
644|M|f3e5|r3k1nr/p1p2ppp/4p3/1qppN3/3P1Pb1/2P3P1/PP1N1P1P/R1Q1K2R b KQkq -|b5e2
644|e|f6e5|8/2R5/p5b1/3pk3/PP6/8/1KP1r3/8 w - -|c7e7 e5d6 e7e2
645|M3|h4h5|8/8/2R5/5k1K/2P2P2/5r2/8/8 b - -|f3h3
645|M|e7g5|r1bqk2r/pp3p2/2n1p3/2pp2bB/5Q2/2NP4/PPP2PPP/R4RK1 w kq -|f4f7
645|e|b3b4|2k1r3/p2n4/1pb3p1/5p1p/1PP1pP1P/4B1P1/P1K1B3/3R4 b - -|c6a4 c2d2 a4d1
645|f|d1c1|6nB/R6p/1p1pkp2/1b6/5n2/8/6PP/2R3K1 b - -|f4e2 g1h1 e2c1
646|f|a4e8|4B1k1/pb3p1p/1p2p1p1/3p4/1P3n2/P1R5/5PPP/5RK1 b - -|f4e2 g1h1 e2c3
646|f|b1c2|1k6/pp3pp1/8/2Pn1B2/8/2P4P/PPK5/8 b - -|d5e3 c2d3 e3f5
646|f|c4a5|1r6/2k2ppp/1p1Rp3/N1bnP3/7P/1P4P1/2R3K1/8 b - -|d5e3 g2h3 e3c2
647|M|f4d5|r1b1k1nr/ppp3pp/1bnp1q2/3N4/1P2P2P/2PP4/P4PB1/RNBQK2R b KQkq -|f6f2
647|M|h7g6|r2qkbnr/pbpnp3/1p3pp1/3p3Q/8/1P2P3/PBPP1PPP/RN2K1NR w KQkq -|h5g6
648|ME|h8b8|kr6/pp3b2/N1p5/3p2p1/6Pq/1B5P/PPP3K1/8 w - -|a6c7
648|f|e2f1|2r2k2/R4p2/1p2p3/4P2p/2nP1P2/8/7P/1R3K2 b - -|c4d2 f1g2 d2b1
649|MR|g3h4|2k3r1/ppp1B2p/5n2/8/2P1p2P/4Nn2/P4P2/RN1Rb2K b - -|g8g1
649|M|b8c6|r2qk2r/pp3ppp/2n5/3B4/8/2P1PQ1P/P1P3P1/2K4R w kq -|f3f7
649|M|f5g7|r4rk1/2R3np/p3p3/q3P3/1p4Q1/8/PP3PPP/5K2 w - -|g4g7
649|M|g7g6|6k1/pp3p1p/1q4p1/5N2/3R1P2/P7/1r2r1PP/3R3K w - -|d4d8 b6d8 d1d8 e2e8 d8e8
649|e7|d6b6|8/8/1q6/8/1k4P1/5P2/5RK1/8 w - -|f2b2 b4c5 b2b6
649|e|b5c4|5k2/1R3n1p/6p1/5p2/2B2P2/1K4PP/8/6r1 b - -|g1b1 b3c2 b1b7
649|f|c5d5|6k1/5pp1/2Np3p/1p1r4/2n2P2/2P5/5KPP/2R5 w - -|c6e7 g8f8 e7d5
650|Mh|d1f3|2kr1bnr/ppp1pppp/8/4q3/8/5Q2/PPPP1PPP/RNB1R1K1 b - -|e5e1
650|M|c3d5|r2r2k1/p2b1p1R/2p1p1p1/3nP3/3p3R/1P1B3P/6P1/6K1 w - -|h7h8 g8g7 h4h7
650|d|d2g5|r2q2k1/pp4pp/5r2/3p2Q1/P1pPb3/2P5/2P1B1PP/R4RK1 b - -|f6f1 a1f1 d8g5
650|f|b8b7|8/1R3p1k/4nb1p/5Np1/4K1P1/8/8/8 b - -|e6c5 e4f3 c5b7
651|P|c3d2|8/8/8/6Pk/3N1P2/1p6/3K1P2/3b4 b - -|b3b2 d2d1 b2b1q
652|MC|d4d6|4r3/pp5k/3R1q1p/5p2/2P1pB2/1P4Q1/P4PPP/6K1 b - -|f6a1 f4c1 a1c1 d6d1 c1d1
652|M|g5f4|3r1rk1/6p1/p6p/4pq2/2p1Nb2/2P2PQP/P7/1R4RK w - -|g3g7
652||c3b4|2rn2k1/p1rqnpbp/1p2p1p1/1P1p4/NB1P4/4PN2/P3QPPP/2R2RK1 b - -|c7c1 f1c1 c8c1
653|MA|a4a3|8/kp1N4/8/1r2P3/5R2/pr3PKp/7P/8 w - -|f4a4 b5a5 a4a5
653|M|d1f3|r3r1k1/2b2pp1/p2q1n1p/1p6/3B4/P1PB1Q1P/1P3PP1/R4RK1 b - -|d6h2
653|M|f2f6|r5k1/ppp2p2/5Qp1/3p2q1/3pb3/P6P/1PP3P1/R4R1K b - -|g5g2
653|f|h2h4|8/1pr2k2/p4pp1/P3p3/4Pn1P/2P3Q1/2P2PP1/6K1 b - -|f4e2 g1h2 e2g3
655|ME|e8g8|rq4rk/1Np3bp/pnn3pN/4p3/3P2b1/2P3B1/PP3PPP/R3R1K1 w - -|h6f7
655|M|g8h8|4rr1k/pp3p1p/1q1p1P2/5pQ1/8/P1NP3P/1P4P1/1R5K w - -|g5g7
655|p5|g3h4|7n/7P/5K2/6p1/7k/8/8/8 w - -|f6g7 g5g4 g7h8
656|3|c8a8|r5k1/3RKp1p/5P2/6P1/8/8/8/8 w - -|d7d8 a8d8 e7d8 h7h6 g5h6
657|M|g1f1|4r2k/1p4p1/p4p2/3Q2p1/2P5/1P4qP/PB1R2P1/5K2 b - -|e8e1
657|c|b3d2|2r3k1/p1r2ppp/8/3p4/3P4/P1p1PPP1/3N3P/R1R3K1 b - -|c3d2 c1d1 c7c1
658|M|e5f6|r4rk1/5p1p/pp2pq2/8/P4b2/3Q3R/1PP2PP1/R6K w - -|d3h7
658|d|g5d5|rnb1r1k1/ppp2ppp/3p4/3q4/8/2PBB1P1/PPPQ1P1P/R3K2R w KQ -|d3h7 g8h7 d2d5
659|MC|c5e3|2r3k1/qb3ppp/4pn2/p7/PpQ2P2/4bN2/1P3PBP/2R3K1 w - -|c4c8 b7c8 c1c8 f6e8 c8e8
659|M|h1g1|6k1/p3pp1p/4n1pQ/P1p1p3/4P2P/1R4K1/5PP1/5qr1 w - -|b3b8 e6d8 b8d8
659|d|h1d1|3r4/1p4kp/p1n3p1/3np3/2B5/6N1/PPP2PP1/1K1R4 b - -|d5c3 b2c3 d8d1
660|M|e6g6|6k1/6pp/p5r1/1p1p1bNq/3P4/2P3Q1/PP3P2/R5K1 w - -|g3b8 f5c8 b8c8
660|d|e3d3|r2r2k1/1p3pp1/p2bp1p1/8/4N3/1PPR4/1P3PPP/R5K1 b - -|d6h2 g1h2 d8d3
660|d|e5d5|rn3rk1/pp3ppp/8/2bq4/8/3B1P2/PPP2P1P/R2QR1K1 w - -|d3h7 g8h7 d1d5
661|MR|b7a6|kr6/2p1bpp1/p1Np4/3P2qp/8/2PP4/P4PPP/1R4K1 w - -|b1b8
662|e|c3a3|8/8/8/ppp1pBR1/4P3/r3k3/7K/8 w - -|g5g3 e3d4 g3a3
663|M|a7a8|r2q1rk1/2p2pp1/p2p3p/1p6/1P2Q3/P2B1P2/4RP1P/5K2 w - -|e4h7
664|MsC|c6a8|B3r1k1/p3qp1p/6p1/2n5/3Q4/8/PP3PPP/R5KR b - -|e7e1 a1e1 e8e1
665|M|g6f8|4qnk1/pp4p1/2r4r/6Q1/2PBp2p/1P2P3/P3K1P1/5R2 w - -|g5g7
665|f|d7a7|8/R4ppn/B3k1p1/6b1/8/1P6/1P6/6K1 b - -|g5e3 g1f1 e3a7
665|f|g3g4|8/5p1p/4p1p1/3p1kP1/p2P1Pr1/8/1KN2R2/8 w - -|c2e3 f5e4 e3g4
665|z1|d3e3|8/8/5p2/3k1Pp1/6P1/4K3/8/8 b - -|d5e5 e3d3 e5f4 d3d4 f4g4
666|e|a8a2|4k2r/1p3ppp/6b1/1pR5/8/8/rP2KPPP/5B1R w k -|c5c8 e8e7 c8h8
666|f|b4c3|6k1/2p3pp/p1N1n3/3rp3/4n3/2p1B2P/PP3PP1/5RK1 w - -|c6e7 g8f8 e7d5
667|M|b1d2|r2qk2r/ppp2pb1/b3p2p/3p4/5BP1/2P1PP1P/PP1N4/R2QK2R b KQkq -|d8h4 f4g3 h4g3
667|M|f6g5|r1b1k1nr/bppp1p2/p1n3p1/4p1qp/PPB1P3/2PP1Q2/5PPP/RN2K1NR w KQkq -|f3f7 e8d8 f7f8
668|f|e1c1|r6r/pppkq2p/3p2p1/4np2/2P3P1/PP2PB1P/1Q1N1P2/2KR3R b - -|e5d3 c1c2 d3b2
668|f|g4g3|b2r2k1/q3rpp1/p1p4p/1pp1P3/2PnN3/1P1P2Q1/PB4PP/3R1RK1 b - -|d4e2 g1f2 e2g3
669|M3|a2c2|6k1/2R4p/8/p4p2/8/7P/2r1r1P1/3R2K1 w - -|d1d8 e2e8 d8e8
669|M|h2g3|r1b2rk1/5p1p/p3p1p1/2q5/1pNb1P2/1B1P2P1/PPQ3P1/R1B2R1K b - -|c5h5
669|e|d6c5|2r5/6pp/4p3/p1kp1p2/Pp5P/2n1P3/2R2PPK/2R5 w - -|c2c3 b4c3 c1c3 c5b4 c3c8
669|f|c5b5|8/5pp1/3kb2p/1R6/8/1p2PP2/4K1PP/8 b - -|e6c4 e2d2 c4b5
669|f|d8c8|2r3k1/5ppp/1pN1p3/8/P2P1n2/8/5PPP/n2R2K1 w - -|c6e7 g8f8 e7c8
670|f|b5b4|8/8/5k1p/5p1K/1r1pnN2/5RP1/5P1P/8 w - -|f4d5 f6e6 d5b4
671|M7|h2h1q|8/8/R7/8/8/6K1/8/6kq w - -|a6a1
671|MR|b4d5|r4r1k/ppp2ppp/3b1N2/3n4/2P4R/1P6/PB3PPP/6K1 w - -|h4h7
671|M|b5b6|1b1r2k1/5ppp/1P1q1nb1/Q7/3Np3/4P2P/1B2BPP1/2R3K1 b - -|d6h2 g1f1 h2h1
671|M|f6e4|1n1qk2r/r1p1bppp/p3p3/4N1B1/1p1Pn3/5QP1/PPP2PKP/3R1R2 w k -|f3f7
671|e7|f4e3|8/5Rp1/8/4p3/P7/3qk3/6PP/4K3 w - -|f7f3 e3e4 f3d3
671|f|c4c5|2r5/4k1p1/4p2p/1NP5/5n2/2R5/6PP/6K1 b - -|f4e2 g1f2 e2c3
673|M2|c6e5|r1rq2kb/pp1bp2p/3p2pB/3Nn1Pn/2B1P3/1N3P2/PPPQ4/R3K2R w KQ -|d5f6
673|ME|f1g1|r1b2rk1/pppp1ppp/7B/3Q4/N1B1P1n1/8/PPP3PP/R5RK b - -|g4f2
673|f|f4g3|6k1/p5pp/2qp4/3Nn3/2P5/1P4p1/P2R3P/R5K1 w - -|d5e7 g8f7 e7c6
674|4|a3b4|8/5k2/3Bp3/4K2p/pP1P1P1P/8/8/8 b - -|a4a3 d4d5 a3a2
674|Mh|e1d1|r1b1k1nr/pppp1ppp/8/2b1p3/4P3/1PN3P1/PBQP1q1P/R2K1BNR b kq -|f2f1
674|Mh|e8f8|5q1k/1b3p1p/p2p3Q/1p2pP2/4P2P/3P4/PP1NK3/8 w - -|h6f8
674|MsC|e2e5|r1b2r1k/ppp2qp1/4p2p/3pQ3/7N/1BP3R1/PP3PPP/R5K1 b - -|f7f2 g1h1 f2f1 a1f1 f8f1
675|Mh|g6f8|4Rn1k/ppp3R1/7p/5N2/8/3P4/2q3P1/5K2 w - -|e8f8
675|MsC|d1c1|r1b1r1k1/pp3ppp/5n2/8/3p4/1P1P2Q1/PBPNqPP1/R1K4R b - -|e2e1 h1e1 e8e1
675|M|d3c4|2kr3r/pppq1ppp/2n2n2/2b1p3/PPP1P3/2P3PP/4N1B1/RNBQK2R b KQ -|d7d1
676|p4|f5f4|1b6/8/1PP3p1/4k2p/1K3p1P/8/8/8 w - -|c6c7 b8c7 b6c7
677|P5|c8c7|4K3/2k5/p1n5/1p1p1P2/3P4/P7/1P6/8 w - -|f5f6 c6d4 f6f7 c7d6 f7f8q
677|f|c6d6|8/p5pp/3k4/2p1NPbP/3pK3/1P6/P7/8 w - -|e5f7 d6e7 f7g5
677|f|f4g3|1r5r/1p1Pk3/1p4pp/1B2p1n1/P5P1/2P3K1/1P1R4/7R b - -|g5e4 g3g2 e4d2
678|M|d3e4|6k1/pp4pp/2n5/2p5/3pQ3/P3P1bP/1PP2rP1/R1B4K b - -|f2f1
678|d|d7d4|1r3rk1/2p1bppp/p3p3/1p2P3/3q3P/P2B1P2/1P3P2/R2QK2R w KQ -|d3h7 g8h7 d1d4
678|f|e3d4|6k1/N5pp/4pp2/1p6/3B4/PPn2P2/2P3PP/3b2K1 b - -|c3e2 g1f2 e2d4
679|f|h6h5|3r2r1/1p6/1Npp4/p6k/4Np1p/5P2/PPPK4/7R w - -|e4f6 h5g6 f6g8
681|M3|g5g4|8/8/5K2/7p/6rk/6p1/8/3R4 w - -|d1h1
681|M|f5g6|r3kbnr/ppB1pppp/6b1/8/8/2N3N1/PPn2PPP/3K1B1R w kq -|f1b5
681|e3|h1h7|8/2k4r/8/8/5K2/8/R7/8 w - -|a2a7 c7d6 a7h7
682|2f|g3g2|8/4p3/6p1/5k1p/p7/7P/2KB2r1/3N4 w - -|d1e3 f5f4 e3g2
682|M|e7g5|1k1r1b1r/pp3Qpp/2pN4/3bP1q1/BP1p4/8/P1P3PP/R4RK1 w - -|f7b7
682|e|f7b3|4k2r/3n2p1/5p1p/1p2p3/pP1pP1P1/Pb1P3P/1r3BB1/R1R3K1 w k -|c1c8 e8f7 c8h8
683|Ms|b3d5|4r1k1/ppp1qpp1/3b3p/3Q4/8/5N1P/PPP2PP1/R1B3K1 b - -|e7e1 f3e1 e8e1
684|M|e1g1|r4k1r/ppp3pp/3b4/3Qq1B1/3pP3/8/PP3PPP/R4RK1 b - -|e5h2
684|c|a2a4|4b3/5k1p/4r1p1/3Qp3/P7/1P4P1/4PPKP/8 b - -|e8c6 e2e4 c6d5
684|e3|h3h5|8/8/2kr4/4K2R/8/8/8/8 b - -|d6d5 e5e4 d5h5
684|f|d1c2|4R3/1p3rpk/p7/2p1B3/2P5/1P1n4/2B2P2/5K2 b - -|f7f2 f1g1 f2c2
685|M|f1e1|8/2P4p/b4Rp1/3kPp2/1B3P2/4p3/r5PP/4K3 b - -|a2a1
685|M|g1f1|8/6nk/1p1R2p1/1P5p/2P1P2N/3P2Pn/r6P/4RK2 b - -|a2f2
685|e|h6g6|8/ppR5/3p2k1/3P2q1/2KB4/8/P7/8 w - -|c7g7 g6h6 g7g5
685|f|a4c6|r4rk1/2p3pp/1pq2p2/p4N1b/3BP3/P1P2P2/6PP/RR4K1 w - -|f5e7 g8h8 e7c6
686|Ms|a1e1|2k3r1/pp4q1/8/4p1rp/1B1pQp2/P2P1R2/1PP2K2/4RB2 b - -|g5g2 f1g2 g7g2
686|M|d3e4|r5k1/pRB5/2n1b2p/2b3p1/2P1Bp2/5N1P/P4pPN/5K2 b - -|e6c4 e4d3 c4d3
686|e|h5h4|2k4r/1p2npp1/1Ppr4/8/3Pn2p/4P1P1/5PK1/R1B2R2 w - -|a1a8 c8d7 a8h8
686|f|g8f7|2r5/5kpp/1p4n1/p2ppN2/6P1/3P2K1/PP1R3P/8 w - -|f5d6 f7e6 d6c8
686|if|e5c4|1r5r/4k2p/p3p1p1/1p4P1/2nNK3/P7/7P/1R1R4 w - -|d4c6 e7e8 c6b8
687|MR|g8h8|2r2b1k/3R3p/1r2pNp1/p3p3/1p6/P1P1P3/1K3PPP/7R w - -|d7h7
687|M|d8f8|5rk1/1p4p1/1q1p2p1/p3n3/P1rNP3/2P5/1P3R2/1K3R2 w - -|f2f8 g8h7 f1h1
687|d|b2d4|r3r1k1/pp1b1p2/5n1p/b2p2p1/N2q4/3B2B1/P4PPP/R2Q1RK1 w - -|d3h7 f6h7 d1d4
687|e|d8a8|r4k2/6pQ/5p1p/4p3/2PpP1qP/3P2P1/6K1/4R3 w - -|h7h8 f8f7 h8a8
688|MC|a1a2|3N2k1/1p4pp/8/1N2p3/1r2P3/8/R1P2PPP/6K1 b - -|b4b1
688|M|c7c4|5r2/8/4pk2/5n2/1qRp4/1P3P2/1BP4Q/1NK5 b - -|b4e1
688|P5|e5f6|8/8/5kPK/7p/5n2/8/8/8 w - -|g6g7 f4e6 g7g8q
688|e|d2c2|6r1/4B2p/2b1p3/5k2/3P4/1P2P3/P1R2K2/8 b - -|g8g2 f2e1 g2c2
688|f|d3c4|3R4/8/6p1/8/2b3k1/8/4p3/4K3 w - -|d8d4 g4f3 d4c4
688|f|g5h4|8/pp2b3/8/3p3p/P2Np2k/2P1P2P/1P3K2/8 w - -|d4f5 h4h3 f5e7
689|Md|c1d1|2k5/p1p2ppp/p7/7b/8/3NbpB1/PPP4P/R2K4 b - -|f3f2
689|Ms|f2h4|r5k1/pp1Q1p1p/5ppB/4b3/7q/8/P5PP/3R3K w - -|d7d8 a8d8 d1d8
689|M|e5f4|r3r1k1/5pp1/4b2p/1qb2N2/p1p1PpP1/P1QpP2P/1P4B1/1R2R1K1 w - -|c3g7
689|Pq|d2e2|8/8/K7/p6p/P7/1P6/4Qk2/8 b - -|f2e2 a6a5 h5h4 b3b4 h4h3 b4b5 h3h2 b5b6 h2h1q
689|d|c8c3|3r2k1/pp3p1p/8/3B1p2/1P2P3/P1r2PP1/7P/3R2K1 w - -|d5f7 g8f7 d1d8
689|d|d2f4|6k1/p1p2p1p/2bq2p1/3pr3/5Q2/1P1B4/P1P2PPP/4RK2 b - -|e5e1 f1e1 d6f4
689|f|f5f4|3r4/6k1/3P3p/8/pp3R2/2n3PB/P1P2P1P/6K1 b - -|c3e2 g1f1 e2f4
689|f|f5g4|8/7p/8/1p6/1Pr3k1/3N2P1/4K2P/8 w - -|d3e5 g4f5 e5c4
689|z1|g6g5|8/8/3p4/3Pp1k1/4PpPp/5P2/6K1/8 w - -|g2h3 g5g6 h3h4
690|M|d6e7|r4k1r/p1pqb1p1/1pN2nBp/8/3P2b1/1Q6/PP3PPP/RN4K1 w - -|b3f7
690|Pq1|h7h5|8/3k4/3P2p1/2K4p/1P6/8/8/8 w - -|b4b5 h5h4 b5b6 h4h3 b6b7 h3h2 b7b8q
690|f|e1c1|5bk1/5p2/2N3pp/1p3p2/8/2n1P2P/5PP1/2R3K1 b - -|c3e2 g1f1 e2c1
690|f|e1e4|8/1p6/p4k2/1b4p1/4R3/2P3P1/1P6/1K6 b - -|b5d3 b1c1 d3e4
691|f|a2b3|5r1k/6pp/6p1/p7/1n2P2P/1B3P2/5KP1/2R5 b - -|b4d3 f2e3 d3c1
691|f|a6c7|r1r3k1/2n3pp/1RN1pp2/p7/2pP4/P7/2P2PPP/2R3K1 w - -|c6e7 g8f7 e7c8
691|f|b1c1|1k1r4/pp4r1/8/P2PN1pp/1P2P3/2n5/6PP/2R2RK1 b - -|c3e2 g1f2 e2c1
691|f|d7e6|8/6k1/4b1p1/1p1p2Np/3P1r1P/r7/5PP1/1R4K1 w - -|g5e6 g7h7 e6f4
692|d|d8d5|r1b1r1k1/ppp2pp1/7p/2bq4/8/2PB2BP/P1P2PP1/R2Q1K1R w - -|d3h7 g8h7 d1d5
692|e3|d6b6|8/8/1r2k3/1p2p1R1/6P1/4KP2/8/8 w - -|g5g6 e6d5 g6b6
692|e7|e4f5|8/5Q2/8/5Kp1/7k/7r/8/8 b - -|h3f3 f5g6 f3f7
692|f|b5a6|8/p7/K3pkb1/2P3p1/3P1p1p/5P1P/P7/5R2 b - -|g6d3 a6a7 d3f1
692|f|b6c6|8/5k2/p1r4p/8/8/1P3N2/P5P1/6K1 w - -|f3e5 f7e6 e5c6
693|Mh|e7e4|5r1k/pp5p/2n4Q/3p4/2pPq1P1/2P2P2/2P2K2/5R2 w - -|h6f8
693|M|e4e5|r1b2rk1/pp1n1ppp/2pbp3/4P1q1/3P1n2/2N2N2/PPBB1PPP/R2Q1RK1 b - -|g5g2
693|e|b5d7|8/3B4/8/2k3p1/6Pp/7r/1R2K3/8 b - -|h3h2 e2f3 h2b2
693|e|g5g8|2B3R1/3Pk3/5b2/4p3/1p2P1K1/8/3r4/8 b - -|d2g2 g4f3 g2g8
693|e|h7h5|1R6/p5p1/3p1k2/3Pp2p/8/P2P4/1P1KBq2/8 w - -|b8f8 f6g5 f8f2
694|Mh|f5e6|r2q2kr/ppp4p/2n1bp1Q/8/2B5/2P5/PPP2PPP/R4RK1 w - -|c4e6
694|g|d8g5|r4rk1/ppp2pp1/2np3p/4p1q1/4P1b1/2NP4/PPPQBPPP/1K1R3R w - -|d2g5 h6g5 e2g4
695|M|d3c5|8/5pk1/3b2p1/2N2p1p/2RP4/1r2P2P/5PP1/6K1 b - -|b3b1 c4c1 b1c1
695|d|c3b3|4r3/7p/pp2bk2/3pp1p1/PP6/1K2RPP1/7P/3R4 b - -|d5d4 b3b2 d4e3
695|e|c7f4|2r2k2/5ppQ/p3p2p/1p1b4/3P1qP1/P7/1P3PP1/1B2R1K1 w - -|h7h8 f8e7 h8c8
695|f|d1e1|r6r/4k3/4p2p/2p1n3/6P1/1BP4P/PP6/4Q1K1 b - -|e5f3 g1f2 f3e1
695|f|f8f4|8/2kn2pp/1pp5/b2p2N1/5r2/3B4/2K2PPP/R7 w - -|g5e6 c7d6 e6f4
696|e3|f1b1|2R5/8/1k6/8/8/8/6K1/1r6 w - -|c8b8 b6c7 b8b1
696|f|b7e4|2rr2k1/p4p1p/1p2p3/6pN/1P2b3/3P4/PK1R2PP/5R2 w - -|h5f6 g8g7 f6e4
696||d7b5|r2qk2r/pp2pp1p/3p1np1/1b1Pb3/Q3PP2/7P/PP4P1/RNB1K2R w KQkq -|a4b5 d8d7 b5d7
697|M|f8d6|rn1qk2r/pppb3p/3b2p1/3Qpp2/P3n3/1B6/1PPP1PPP/RNB1K1NR w KQkq -|d5f7
697|Pq1|g5g4|8/pp6/8/4K2p/5Pk1/1P6/P7/8 w - -|f4f5 h5h4 f5f6 h4h3 f6f7 h3h2 f7f8q
697|e3|e1e2|8/2r4p/6k1/2p1Kp2/8/8/2P1R1PP/8 b - -|c7e7 e5d5 e7e2
697|e|a1b2|r7/5ppp/8/1pk5/2b5/5P2/PK1R2PP/2R5 b - -|a8a2 b2b1 a2d2
697|f|f7f5|6k1/6p1/7p/5p2/8/8/r2BK1PP/3B4 w - -|d1b3 g8f8 b3a2
697|f|g8f8|1r3k2/5p1p/4p1p1/3pN3/2pP4/b3P1P1/P3RP1P/5K2 w - -|e5d7 f8e7 d7b8
698|2f|e3b3|8/8/p1k5/8/P5p1/1q6/4NB1P/4K3 w - -|e2d4 c6c5 d4b3
698|d|a1e1|r5k1/pp2qpp1/2p2n1p/2Ppn3/PP1Q4/1BN2P1P/5PP1/4R1K1 b - -|e5f3 g2f3 e7e1
698|f|c8d7|7r/1p1k4/2p3q1/p3p1B1/P7/2P2N2/5PP1/5RK1 w - -|f3e5 d7c8 e5g6
698|f|d6d5|3r2k1/2p2p1p/6p1/1p1qp3/1Pn1N3/2Q4P/2P2PP1/1R4K1 w - -|e4f6 g8f8 f6d5
699|M7|h1h2|7k/7p/p1p1p1r1/3pPp1Q/5P1K/P5P1/1r5R/R7 b - -|b2h2
699|MsC|a5a4|6k1/1b1r1ppp/3P4/1q2P3/p7/B1R2P2/6PP/2R3K1 w - -|c3c8 b7c8 c1c8 d7d8 c8d8 b5e8 d8e8
699|M|f2e2|8/pbp5/6kr/2P3p1/3B1pK1/2P5/PP2R1P1/8 b - -|h6h4
700|M|b6a4|6k1/p3rpp1/7p/4p3/nP2B3/7P/2R2PP1/5K2 w - -|c2c8 e7e8 c8e8
700|P6|d1h5|8/7K/1Q6/1P1p3q/8/8/3k4/8 w - -|b6h6 h5h6 h7h6 d2c2 b5b6 d5d4 b6b7 d4d3 b7b8q
701|f|a8f8|5r2/1p1b1r1k/3p2p1/2pP4/PpP3P1/1P3N1P/1B3pK1/5R2 w - -|f3g5 h7g8 g5f7
701|f|e5e6|3r2k1/8/p3R1pp/3n1p2/PpNP4/1P1K4/3N1PPP/8 b - -|d5f4 d3e3 f4e6
702|ME|f8g8|rnbq2rk/pppp2pp/3b4/6N1/2B2p2/2P1B3/PPP2PPP/2KR3R w - -|g5f7
702|M|c2a1|r2q1bkr/ppp3pp/3p2n1/4p1N1/4P1Q1/P1PP4/1P1N1PPP/n1B2K1R w - -|g4e6
702|M|e6d7|r3r1k1/pppb1pp1/2n4p/3p2q1/8/2PBR3/PPP1QPPP/4R1K1 w - -|e3e8 a8e8 e2e8 d7e8 e1e8
702|f|h7g7|8/2r3k1/2Pp1Np1/p5Pp/8/Pp6/6P1/2K5 w - -|f6e8 g7f8 e8c7
703|M|g8f8|4rk2/2pn1rpq/1p1p1p1N/pP1Pp2Q/2P1P3/6RP/6P1/5RK1 w - -|h5f7
703|d|d1c2|2rq1rk1/2b1n1pp/1p2pp2/pP1p4/3P4/P2BPN2/2Q2PPP/2R2RK1 b - -|c7h2 f3h2 c8c2
704|M|e6c8|1kBr4/p1b5/2p2R1B/Pp6/4P3/1NP4P/1P4P1/7K b - -|d8d1 f6f1 d1f1
704|e3|e7d7|8/3k3r/R6P/4r1PK/8/8/8/8 w - -|a6a7 d7e8 a7h7
705|MA|h1h2|r7/1Q6/p3pkp1/1p3p2/8/1B6/P1P1nPPK/1R3R2 b - -|a8h8 b7h7 h8h7
705|MsC|f1d1|r6k/pppR1r1p/5q2/8/4P3/7Q/PP3PPP/3R2K1 b - -|f6f2 g1h1 f2f1 d1f1 f7f1
705|f|b6b5|8/3k1n2/4n3/1RP1p2p/4P2P/5KP1/8/8 b - -|e6d4 f3e3 d4b5
707|M|d6d5|4Q3/3n4/1p4pk/2pq1p1p/5P2/5PP1/PP4K1/8 w - -|e8h8
707|Pq1|g6g5|8/8/8/6pp/3P3k/P7/1K6/8 w - -|d4d5 g5g4 d5d6 g4g3 d6d7 h4h3 d7d8q
708|M3|g2g3|2k5/1pp1r1pp/p3p3/4P3/2PR4/KP4r1/P7/5R2 w - -|f1f8 e7e8 f8e8
708|d|b7b6|r1b2rk1/p1q1ppbp/1p4p1/8/2BPP3/8/PBQ2PPP/2KR3R w - -|c4f7 f8f7 c2c7
708|e|b8f8|5r2/p3k3/2p1p1pb/4P2p/3PKP2/2B5/P7/5R2 w - -|c3b4 e7e8 b4f8
708|f|d7e8|3rb3/ppp3kp/2p4b/2N2p2/8/1B6/PPP3PP/1K3R2 w - -|c5e6 g7f6 e6d8
709|MC|e1e6|6k1/pp5p/1b2Rpp1/2pp1q2/5B2/2P3Q1/PP3PPP/7K b - -|f5b1 f4c1 b1c1 e6e1 c1e1
709|MC|e8e2|7k/p5pp/5q2/8/2P5/2bP3b/P3rP1P/1R4K1 w - -|b1b8 h3c8 b8c8 e2e8 c8e8 f6f8 e8f8
709|f|b5b4|8/8/5k2/6pp/1R6/8/Pn3K1P/8 b - -|b2d3 f2f3 d3b4
709|f|e7e6|8/1p6/4k1p1/6P1/5P2/2P1K3/2r1N3/8 w - -|e2d4 e6d6 d4c2
709|f|g2f3|3b1k2/8/1P1p2pp/N3pp2/8/3B1P1P/8/6K1 b - -|d8b6 g1f1 b6a5
709|q5|g3g4|8/8/8/pp5N/6KP/1k6/8/8 b - -|a5a4 h5f6 a4a3 h4h5 a3a2
710|MA|f3e4|6k1/1pp2ppp/6r1/2Pp4/pP1BP1P1/P3n1PK/8/R1R5 b - -|g6h6
710|d4|e6f5|8/2b5/7p/5kp1/8/5KPP/7B/8 w - -|g3g4 f5e6 h2c7
710|e|g3g2|r5k1/pp4pR/2p2p2/3p4/3n4/P1N5/KP4r1/7R w - -|h7h8 g8f7 h8a8
710|e|h4h3|2k3r1/R7/2p5/pp3p2/1bP1pP2/1P2B2p/1P4PP/5K2 w - -|a7a8 c8d7 a8g8
711|M|b7g2|rn1q1rk1/p1p2ppp/4pb2/1p4N1/2pP4/6P1/PPQ1PPbP/RN3RK1 w - -|c2h7
712|f|e7b7|r5k1/1R4pp/p1pN4/3n1p2/5n2/1P5P/P5P1/2R3K1 b - -|f4e2 g1h2 e2c1
713|M2|f3d4|r1b1k1nr/pppp1ppp/8/qN2P3/1n1N4/8/P1P1PPPP/1R1QKB1R b Kkq -|b4d3
713|M|c6e5|1r3rk1/pbqn1ppp/1p2p3/2p1n1N1/2P5/PN4P1/1P3PBP/RQ2R1K1 w - -|b1h7
713|d|a4c4|r1q2k1r/5ppp/4p3/p1b1P3/2Q2P2/P3B3/6PP/1R2R1K1 b - -|c5e3 e1e3 c8c4
713||e3f3|7k/5pp1/p6p/1p3Q2/1P2P2P/P2r1qP1/6K1/8 w - -|f5f3 d3f3 g2f3
714|P6|c7d7|8/3q4/k7/1p3KP1/8/1Q6/8/8 w - -|b3e6 d7e6 f5e6 b5b4 g5g6 b4b3 g6g7 b3b2 g7g8q
714|f|b8c8|2r3k1/5pp1/1pNp3p/p7/2P5/1P3r2/P6P/6RK w - -|c6e7 g8h7 e7c8
714|f|d5c3|4q3/pp2b1k1/4Rpp1/2p5/6P1/2n2P2/PP6/4R1K1 w - -|e6e7 e8e7 e1e7
715|M|g1f1|3rr1k1/2p2ppp/p1Q5/1p6/5B2/2P2N2/PP3PPP/5K2 b - -|d8d1 f3e1 d1e1
716|Pq6|g4d7|8/3Q4/8/p6K/kq5P/8/8/8 b - -|b4b5 d7b5 a4b5 h5h6 a5a4 h4h5 a4a3 h6g7 a3a2 g7g8 a2a1q
716|e3|c2d3|8/5ppp/8/5P2/1kr3PP/3K2R1/8/8 b - -|c4c3 d3e4 c3g3
717|M|d6a6|2k2bnr/ppp1ppp1/r7/5q2/Q1P4p/P2PBN2/1P3PPP/R4RK1 w - -|a4e8
718|M|d4e3|rnbq1bnr/ppp1k2p/3p1p2/6pQ/2B5/4p1B1/PPP2PPP/RN2K1NR w KQ -|h5f7
719|h|g1h3|r3r1k1/pp3p1b/2q2p1b/7P/2pP1P2/2P4N/PP1R1Q2/K2B3R b - -|c6h1 f2g2 h1g2
720|P|e5e4|8/8/4K3/1k1p4/3PQ3/8/8/8 b - -|d5e4 d4d5 e4e3 d5d6 e3e2 d6d7 e2e1q
720|e|f3e3|8/8/3p1k1p/p1pPb3/P7/4K2P/8/6R1 b - -|e5d4 e3d2 d4g1
721|MB|b6d4|r3kb1r/pp3ppp/4p3/3pP3/3qb2B/1PN5/P3BPPP/R4RK1 w kq -|e2b5
721|f|b6a7|8/k3N3/8/1P3p2/3b1P1p/8/6K1/8 w - -|e7c6 a7b6 c6d4
721|f|c4d4|8/8/1pk1p1p1/4Pp1p/P2K1P2/4n1PP/8/4B3 b - -|e3c2 d4d3 c2e1
721|f|d7a7|1r6/R5p1/3P1pk1/2B4p/pn5P/5PP1/5K2/8 b - -|b4d3 f2e3 d3c5
721||g5e7|r2q1k1r/pp1bBpbp/3N2p1/4Q2n/8/8/PPP2PPP/R3KB1R b KQ -|d8e7 e5e7 f8e7
722|M|b4c3|3R4/pp4k1/2b2npr/3p4/8/2q5/PP2RPP1/6K1 w - -|e2e7
722|M|d7e7|6k1/p3R3/7p/5ppq/8/2Q1P3/PP3PPP/6K1 b - -|h5d1 c3e1 d1e1
723|e3|f6g6|1R6/1p6/p5k1/3p4/8/8/PP4r1/2K5 w - -|b8g8 g6f6 g8g2
724|MC|e1e3|4r1k1/pp3pp1/7p/3p1P1Q/5r2/2B1R3/PP4PP/7K b - -|f4f1
724|Mf|d4a7|2k2r1b/Qpp1R3/p2p1pq1/3P2pr/2P4p/1P3R2/PB3PPP/6K1 b - -|g6b1 b2c1 b1c1 e7e1 c1e1
724|P6|c3c4|8/8/8/2PQ4/1pq2K2/1k6/8/8 w - -|d5c4 b3c4 c5c6 b4b3 c6c7 b3b2 c7c8q
725|d|f5h6|2r2rk1/pp2nppp/4p2n/3pP3/N2q2P1/PP1B3P/5P2/R2Q1RK1 w - -|d3h7 g8h7 d1d4
726|e3|b6b4|8/5k2/8/7r/1R3K2/5P2/8/8 b - -|h5h4 f4f5 h4b4
726|f|a4b2|8/2k3p1/7p/1RP5/2r3P1/1p3P2/bN3K1P/8 b - -|c4c2 f2e3 c2b2
726|f|f3g2|r2q1rk1/1pp2pbp/p2p1np1/3Np1B1/2PnP3/3P2P1/PP3PBP/R1Q2RK1 b - -|d4e2 g1h1 e2c1
726||c5f2|r1b1k1nr/3p1ppp/pqp1p3/8/2B1PB2/2N3P1/PPPQ1b1P/R3K2R w KQkq -|d2f2 b6f2 e1f2
727|MO|f6d4|8/6r1/8/2R3pp/3bpk2/p6P/P1Br1PK1/4R3 w - -|e1e4
728|M|e8e7|r1bq3r/1p1nk1pp/p2bpp2/3pN2Q/2pP1P2/2P5/PP1N1PPP/R3KB1R w KQ -|h5f7
728|M|f8f7|r1b4k/1pq2rpp/p1n5/8/2B2b2/8/PP2QPPP/R2R2K1 w - -|e2e8 f7f8 e8f8
728|d4|f7e6|8/1p4bp/2p1k1p1/5p2/3Pp3/P1B1P2P/1P1K2P1/8 w - -|d4d5 e6d5 c3g7
728|e3|e6f5|5r2/8/8/5k2/8/4R3/6K1/8 w - -|e3f3 f5e5 f3f8
728|ea|d2c1|7r/ppp3k1/2P4r/8/5P2/P3P3/6P1/2B2RK1 b - -|h6h1 g1f2 h1f1 f2f1 h8h1 f1e2 h1c1
728|f|a5a7|5b1r/R5pp/5pkn/4p3/8/1P6/2PB2PP/5RK1 b - -|f8c5 g1h1 c5a7
728|q|f6a1|8/7p/1p6/6K1/8/6PP/k7/Q7 b - -|a2a1 g5h6 b6b5 h6h7 b5b4 g3g4 b4b3 g4g5 b3b2
729|M|b6a5|2kr2nr/p1pqb3/3p1p1p/p3P1p1/P2p1P2/3P1Q1P/1PP3P1/R1B2RK1 w - -|f3a8
729|P4|c3b4|1B6/8/p7/P2p1k1p/1PpP1p1P/5P1K/8/8 b - -|c4c3 b4b5 c3c2 b5a6 c2c1q
729|e3|c6d5|3r4/7p/p3p1p1/1ppkPp2/5P1P/1P2P3/P1K4R/8 w - -|h2d2 d5e4 d2d8
729|e3|f4f2|8/pp2R1p1/8/3p1k1p/8/1P5P/P4rPK/8 w - -|e7f7 f5e4 f7f2
729|e7|d7d8q|3Q4/5k1p/6p1/6P1/3K1P2/7P/7r/8 b - -|h2d2 d4e4 d2d8
730|M4|f3d1|8/5p1k/4b1p1/2p5/5P2/6P1/7P/3B2BK b - -|e6d5 d1f3 d5f3
730|M|c6e7|r2q1rk1/4npp1/b2bp3/p2p2P1/2pP1P2/2P1PN2/P1QK1B2/R4B1R w - -|c2h7
730|M|d4a1|r1b2k1r/pp2ppbp/6p1/1B6/4P3/4B3/P4PPP/q2Q1RK1 w - -|d1d8
730|f|h3h4|8/q5pk/P1p4p/R1P2pr1/7P/1B3Pn1/3Q2PK/8 b - -|g3f1 h2h1 f1d2
730|x|d2d1|rB4k1/P4pp1/4p2p/3p1b2/B2P4/4P2P/2p2PP1/2Rr2K1 w - -|c1d1 c2d1r a4d1
731|P6|f5f6|8/5pKP/2k2Q2/8/6P1/8/1qp5/8 b - -|b2f6 g7f6 c2c1q
731|f|d2g5|r6k/4r2p/1R2p1p1/p2p2Q1/P2P2Pn/8/5P1P/6K1 b - -|h4f3 g1g2 f3g5
732|M|f3h1|7k/p5pp/3PB3/2p1p1P1/2P4P/P2Pb3/1q6/3R1K1Q b - -|b2f2
732|M|g8h7|r2q1r2/1bp2p1k/p2p1p1B/1p2P3/1P6/6QP/P4PP1/b3R1K1 w - -|g3g7
732|f|h2h3|8/2R1n3/4kp2/2P1p1pp/8/1PKP3P/1P4P1/8 b - -|e7d5 c3c4 d5c7
733|e6|g4h5|2Q5/K7/6p1/7k/8/8/8/7q w - -|c8h8 h5g5 h8h1
734|1|b6a5|8/8/8/K7/p7/P1k5/8/8 b - -|c3b3 a5b5 b3a3 b5c4 a3b2
734|MasO|c1f4|r3r3/pp4kp/2n3p1/8/1b3B2/1Q1P4/PPP2PPP/RN2qRK1 b - -|e1f1 g1f1 e8e1
734|M|a4a2|3r2k1/5pp1/7p/p7/1p2RP2/7P/q2r2P1/1Q2R2K w - -|e4e8 d8e8 e1e8
734|P3|h2h4|8/8/6p1/1P3p1k/2R4r/K7/8/8 w - -|c4h4 h5h4 b5b6 f5f4 b6b7 f4f3 b7b8q
734|Pq1|f2e3|8/8/6p1/4K3/8/3Pk3/8/8 w - -|d3d4 g6g5 d4d5 g5g4 d5d6 g4g3 d6d7 e3f2 d7d8q
734|kc|d4a7|2r3k1/Bp3p1p/7p/3p4/8/1P3B2/P5PP/2rR2K1 b - -|c1d1 f3d1 c8c1 g1f2 c1d1
734||g4g3|8/p7/1p6/2ppPpk1/8/2P1PKr1/PP6/8 w - -|f3g3 f5f4 e3f4
735|d|g2f1|2k4r/pp5q/2p1p2r/5ppn/P2P4/2P2PP1/1PB2Q1R/5K1R b - -|h5g3 f2g3 h6h2 h1h2 h7h2 g3h2 h8h2
735|f|d2d5|3r3k/p4pp1/2R1pn1p/1p1rN3/8/P5P1/5P1P/5RK1 w - -|e5f7 h8h7 f7d8
736|M7|a3a2|3R4/1q6/3R4/6pk/7p/4K2P/p7/8 w - -|d8h8 b7h7 h8h7
736|ME|c4b3|6nk/6pp/1r6/4N3/8/1p5P/5PP1/1R4K1 w - -|e5f7
736|M|e8f7|r2q1bnr/pp2pkpp/3p2n1/2pN3b/Q3P3/2P2N1P/PP1P1PP1/R1B2RK1 w - -|f3g5
736|f|f5e4|4r3/pb3qbk/2pr2p1/2p4p/2Ppp2P/1P1P1PPN/P4QK1/1R5R w - -|h3g5 h7g8 g5f7
737|Mc|f8f7|rnb3k1/ppp2rpp/3p3q/8/2B4P/8/PB3PP1/R3R1K1 w - -|e1e8
737|d|f4f5|3r2k1/1p3pbp/8/p2P1qp1/4R3/1P1Q1N2/P5PP/7K w - -|e4e8 d8e8 d3f5
737|m|d7d4|r3k2r/ppp1bppp/2n5/4P3/3q4/5B1P/PP3P2/R1BQ1RK1 w kq -|f3c6 b7c6 d1d4
738|M|g5d2|2r2r1k/pp1b3p/6p1/3B4/1n2P1p1/1KP3B1/PP1q3P/4R3 w - -|g3e5 f8f6 e5f6
738|f|e4f6|3k4/1pp2p1p/p1p2Np1/4P3/5n2/7b/PPP2P1P/2K3R1 b - -|f4e2 c1d2 e2g1
738|f|f3e5|1k6/1p6/p2r4/4N3/1P1nPp2/P1R4P/6P1/6K1 b - -|d4e2 g1f2 e2c3
738|f|g1f1|2r4k/p4r1p/8/1p3p2/3P1B2/1n2P1P1/5P1P/1R2RK2 b - -|b3d2 f1g2 d2b1
739|M|d1f3|r1b1k2r/ppp2pp1/3p4/7p/1PPNPqn1/3B1Q1P/P4PP1/R4RK1 b kq -|f4h2
739|M|e7f6|r1bq1bkr/3p2pp/p1n2p2/1p4N1/8/2N2Q2/PP3PPP/R1B1K2R w KQ -|f3d5
739|er|c8b8|1r1k3r/pQ3ppp/3b1q2/2p5/8/6PN/PR3PKP/7R w - -|b7b8 d6b8 b2b8 d8c7 b8h8
739|f|a3a4|8/7p/2p3p1/p1Bk4/rP3K2/8/4N1PP/8 w - -|e2c3 d5c4 c3a4
739|f|c3a4|r7/1R5p/5pkb/p1p2p2/N2n1P2/6P1/PP5P/2R3K1 b - -|d4e2 g1f1 e2c1
739|f|e1e5|2r1r1k1/8/4p3/p3R3/1p3P2/3B4/6P1/B5K1 b - -|c8c1 g1f2 c1a1
739|f|g1c1|8/8/8/7p/p1k3p1/5p2/1nN2K1P/2R5 b - -|b2d3 f2e3 d3c1
740|MO|a1c1|2r3k1/1p3ppp/p3p3/1b6/8/1P2R1Q1/P2N1PPP/2R3K1 b - -|c8c1 e3e1 c1e1 d2f1 e1f1
740|f|c8f5|r4rk1/2R2ppp/2Np4/3P1b2/8/1p6/5PPP/1R4K1 w - -|c6e7 g8h8 e7f5
741|Mf|d7e5|r1b3k1/pp2rppp/8/4n3/2q5/7P/PPP2PP1/R2QRNK1 w - -|d1d8 e7e8 d8e8
741|Mq1|a5a4|6k1/6P1/1p4K1/8/p7/7P/8/8 w - -|h3h4 a4a3 h4h5 a3a2 h5h6 b6b5 h6h7
741|M|a6c4|r4rk1/p4ppp/2pR4/4PQ2/2b3P1/1q1B1K2/n6P/7R w - -|f5h7
741|M|e5f6|r3k2r/ppq1b1p1/4pPp1/2np4/3B4/2P5/PPQN1PPP/4RRK1 b kq -|c7h2
742|3|g5g4|R7/8/6p1/7k/6pr/6K1/8/8 w - -|a8h8 h5g5 h8h4
742|Mks|g3f5|r5k1/ppb1rpp1/3q1n1p/2p1nN2/3p4/PB1P3P/1PPB1PP1/R2Q1RK1 b - -|e5f3 g2f3 d6h2
742|f|f7f5|4r1k1/2p4p/1p4p1/p1b1pp2/P5N1/2P2P1P/1P3P2/3R2K1 w - -|g4f6 g8f7 f6e8
743|MsC|e1e2|2r3k1/1p1b1pp1/p3p2p/2qp4/8/1B4Q1/PB2RPPP/6K1 b - -|c5c1 b2c1 c8c1 b3d1 c1d1 e2e1 d1e1
743|M|f1e1|4r1k1/1Bp2pp1/8/2b2bPp/P6P/1N3n2/1PP5/R1BKR3 b - -|e8e1
743|M|g2f1|6r1/3Q1p1k/2p5/p1Pp4/P2Pp3/4P1r1/3N4/5K2 b - -|g3g1 f1f2 g8g2
743|d4|e2d3|8/p4k2/3B3p/2p2pp1/Pb6/1P1KP2P/5PP1/8 b - -|c5c4 d3c4 b4d6
743|pD5|h8f7|8/5n1P/8/4kPK1/8/8/8/8 w - -|g5g6 f7h8 g6g7 e5f5 g7h8
743|z1|e5e6|8/8/4k2p/p1p3pP/P1p3P1/2P2K2/8/8 w - -|f3e4 e6d6 e4f5 d6d5 f5g6
744|D|d1c2|1r4k1/pp5p/6p1/2p1Q3/4R3/1P4PP/P1q4K/8 w - -|e4e2 c2e2 e5e2
744|M2|d6f5|r1b1kb2/ppp2pp1/7r/3p1n2/5q1P/2P2P2/PP2B1K1/RN2Q1NR w q -|e2b5 e8d8 e1e8
744|MC|e1e6|2r2rk1/1p4pp/p2pR3/2q5/8/2P5/PP3PPP/R1BQ2K1 b - -|c5f2 g1h1 f2f1 d1f1 f8f1
744|q6|g4f3|8/8/1pq2k2/8/8/5QP1/6PP/7K b - -|c6f3 g2f3 b6b5 h1g1 b5b4 g1f2 b4b3 f2e3 b3b2
745|M2|f7f3|rqb3k1/pp2n1pp/8/1N1R4/1bB1P3/5r2/PP3PPP/R5K1 w - -|d5d8
745|p5|c2a1|8/8/8/1K6/1p6/1P1k4/p7/N7 b - -|d3c3 b5c5 c3b2 c5b4 b2a1
746|Mx|b4f8|2Q2q1k/p4rp1/1p2p2p/n3P3/3PB3/r3P3/6PP/5RK1 w - -|c8f8 f7f8 f1f8
746|M|e6c4|r2q1rk1/1p2pp1p/p2p2pP/8/2bQP3/2N5/PPP2PP1/2K4R w - -|d4g7
746|f|g7g5|r4k2/p7/2p1p3/1p4R1/2p3Pn/P1B4P/1PP2P2/6K1 b - -|h4f3 g1g2 f3g5
747|MO|f8g8|r1b3k1/ppp2p2/4pB2/3pP3/2nP4/3B1N2/qPP2PP1/2K4R w - -|h1h8
747|M|c6c5|rnbq1rk1/pp3p2/7p/2pp2pN/3Qn3/2P5/PPP1BPPP/R1B2RK1 w - -|d4g7
747|M|f7f6|r1bq1rk1/ppp3p1/2np1p2/2n1p1NQ/2P5/2P5/PP3PPP/R1B2RK1 w - -|h5h7
748|MA|g8h7|r4r2/4Nppk/p3p3/3p4/2p5/P1Pq4/1P4R1/4R1K1 w - -|g2h2 d3h3 h2h3
748|MR|h3e6|r6k/r4Pp1/4B2p/3n4/7P/2n1BP2/P2R1P2/K3R3 b - -|a7a2 d2a2 a8a2
748|M|f7e6|r2qr1k1/ppp1b3/2nppn1Q/4p3/2B1P3/3P4/PPP2PPP/RN3RK1 w - -|c4e6
749|6|d4d8|3q4/7p/1K6/P1Q2p1P/5k2/8/8/8 w - -|c5c7 d8c7 b6c7 f4e3 a5a6 f5f4 a6a7
749|M|f4f3|r3r1k1/pR3ppp/3q4/2pp4/8/2NP1QPb/PPP2P1P/R1B3K1 b - -|e8e1
749|d|d1d2|3r4/1b5p/p2b1k2/1p3p2/4p3/1BP5/P2R1PPP/4R1K1 b - -|d6h2 g1h2 d8d2
749|e3|e6d7|5k2/R2K2p1/5p2/3P3P/8/4r3/8/8 b - -|e3e7 d7c6 e7a7
749|kac|h1g1|2r3k1/pp3ppp/8/8/8/N6P/PP1p2P1/2rR1RK1 b - -|c1d1 f1d1 c8c1 g1f1 c1d1
750|M|b7a8|B2kr3/p1p2ppp/3p4/8/4n3/6P1/PPPP3P/RNBK4 b - -|e4f2
750|PqD6|b3d3|8/8/6K1/p7/8/3Q4/1q4P1/1k6 b - -|b2c2 d3c2 b1c2 g2g4 a5a4 g6f7 a4a3 g4g5 a3a2 g5g6 a2a1q
751|MsC|d5d6|5rk1/1p3r1p/p2RbqpQ/4p3/2p1p3/2P1P1N1/PP3PPP/3R2K1 b - -|f6f2 g1h1 f2f1 g3f1 f7f1 d1f1 f8f1
752|P|e4f4|8/6k1/4Kp2/6p1/1P3RP1/8/8/8 b - -|g5f4 b4b5 f4f3 b5b6 f3f2 b6b7 f2f1q
753|MH|f4g6|3r3r/p3kpp1/PppNp1np/4P3/8/4P3/1P4PP/R4R1K w - -|f1f7
753|MxC|a1e1|r3r1k1/pp3pp1/2p2n1p/3pRB2/3P1Q2/1Pq5/P1P2PPP/4R1K1 b - -|c3e1 e5e1 e8e1
753|MxC|f8c8|2r3k1/1Q3ppp/4p3/p3q3/8/2r1P3/P4PPP/2R2RK1 w - -|b7c8 c3c8 c1c8
753|gdc|b7e4|3k3r/p7/5n1p/1pp5/4b3/2Pn2P1/P2N1PP1/3R1K1R w - -|d2e4 f6e4 d1d3
754|M2|d7d6|r1b1kb1r/ppp2p1p/3p1p2/8/8/2N2N2/PP1KB1PP/n1B1R3 w kq -|e2b5 e8d8 e1e8
754|MPq1|h4h5|8/8/8/1p5P/8/3k2p1/6P1/7K b - -|b5b4 h5h6 b4b3 h6h7 b3b2 h7h8q b2b1q
754|M|f7g6|r4rk1/pp1bn2p/1qn1p1pB/1B2Q3/3N4/8/PPP3PP/R5K1 w - -|e5g7
754|Pq|h5g3|8/8/5K2/1kp5/5P1P/3b2N1/8/8 b - -|c5c4 f6e5 c4c3 e5d4 c3c2 d4d3 c2c1q
755|M|h1h2|8/R4Qpk/4p2p/3p4/3P4/4P2P/4nPPK/2q5 b - -|c1g1
756|MO|c6h6|r5rk/3R2p1/7q/8/8/2PBQ3/1P1K4/8 w - -|e3h6 g7h6 d7h7
756|M|e1e3|5rk1/pp4p1/2p1p1pp/2P5/2PP1nP1/4RqBP/P1Q2P1K/8 b - -|f3g2
756|M|h6f8|r4B1k/pp3p1p/2npb1p1/2p1b3/4P2q/P1NP1Q2/BPP3PP/R4R1K b - -|h4h2
758|MU|g5f4|4rkr1/ppp4p/2np4/5b2/5q2/6P1/PQ3P1P/R5K1 w - -|b2f6
758|Mk|d5b4|r1b2rk1/pp2qpp1/2p1pn1p/8/1n1PN3/3QPN2/PPB2PPP/R4RK1 w - -|e4f6 g7f6 d3h7
758|M|d2e2|r1b1k2r/1pp2ppp/p2p4/4p3/3bPq2/P1NP1P1P/1PP1K1P1/R2Q1B1R b kq -|f4e3
758|v|b6b5|8/6p1/3k1p2/1pbPp3/2R1P2N/7P/4r1PK/8 w - -|h4f5 d6d7 c4c5
759|MxC|f1d1|3r1rk1/pp3p1p/6p1/3R4/2P1p1q1/1P2P3/PQ3PPP/3R2K1 b - -|g4d1 d5d1 d8d1
761|5|a4b5|8/8/1p2p1k1/1Kp3p1/2P1P1P1/3Ppn1P/1P2N3/8 b - -|f3d4 e2d4 c5d4
761|D|e1e2|8/p3kb2/1r6/1p1pP3/2pP1QP1/4PR2/PP2q2K/8 w - -|f3f2 e2f2 f4f2
761||e6d5|3rk3/p3qpp1/1p5p/bP1bP3/P7/1Q4PP/1B3P2/3R2K1 w - -|d1d5 d8d5 b3d5
762|M3|c7c5|R2R4/5p1k/4p1p1/2r1P2p/2r5/7P/5PP1/6K1 w - -|d8h8 h7g7 a8g8
762|M3|h8h7|2R5/p5pk/1p4p1/8/3r4/2R5/r4P1P/5K2 w - -|c3h3 d4h4 h3h4
762|M|c3e4|2r4k/p1q2ppp/2r2n2/4b3/4N1PP/1B3Q2/PP1B1P2/K1R4R b - -|c6c1 d2c1 c7c1 h1c1 c8c1
762|M|f8e7|6Q1/1p2kp2/p1n1pN1p/3pP1p1/1P1P2P1/q3P2P/5K2/8 w - -|g8e8
762|P5|c2b2|8/5Kp1/1p3nP1/5P2/1p6/8/1k6/8 w - -|f7g7 b4b3 g7f6 b2a1 g6g7 b3b2 g7g8q
762|Pq1|c4b3|8/p7/6K1/1p6/7P/Pk6/8/8 w - -|h4h5 b3a3 h5h6 b5b4 h6h7 b4b3 h7h8q
762|d4|g3f3|8/1b2k3/p3p1Bp/1p1pP1bP/1P4P1/2B2K2/1P6/8 b - -|d5d4 f3e2 d4c3
762|if|b3b4|2r1r3/pp3pkp/6p1/P1nN3n/1P6/3PP3/3KN1PP/R4R2 b - -|c5b3 d2d1 b3a1
762|q1|f4e5|8/6p1/p6p/4KP2/8/1k4P1/7P/8 b - -|a6a5 e5e6 a5a4 e6f7 a4a3 f7g7 a3a2
763|MC|f1f2|5rk1/1pp2q1p/p1np2p1/3Np1Bn/4P1Q1/3P4/PPP2RPP/R5K1 b - -|f7f2 g1h1 f2f1 a1f1 f8f1
763|Pq3|a5c5|8/8/8/2R2rkp/P1K5/8/8/8 b - -|f5c5 c4c5 h5h4 a4a5 h4h3 a5a6 h3h2 a6a7 h2h1q
763|c|h4f3|3r2k1/1p3pp1/1b6/8/1P6/5N1P/1Pb3P1/4Q2K b - -|d8d1 e1d1 c2d1
763|d|d7d5|r4rk1/pp2ppbp/5np1/n1pq2N1/4N3/3P1Q2/PPP2PPP/R1B2RK1 w - -|e4f6 e7f6 f3d5
764|Pq4|f3g4|8/8/4B3/6p1/PK3kb1/8/8/8 w - -|e6g4 f4g4 a4a5 g4h3 a5a6 g5g4 a6a7 g4g3 a7a8q
765|MC|a6a4|B1R5/5ppk/1p2p1qb/3pP2p/Q7/4P2P/PP3PPB/6K1 b - -|g6b1 c8c1 b1c1 a4d1 c1d1
765|P1|a2a4|8/8/8/3pp3/PP6/3K1k2/8/8 b - -|e5e4 d3d4 e4e3 b4b5 e3e2 b5b6 e2e1q
766|5|c2a1|8/8/p1n5/2p1k2p/P1Pp2pP/3P1pP1/1K3P2/N7 b - -|c6b4 a1b3 b4d3
766|M7|d6g6|8/p3k3/2p3R1/5r2/8/6Q1/P1r3PP/6K1 b - -|c2c1 g3e1 c1e1
766|MfsC|d4d7|2r3k1/p2Q1ppp/b3p3/6B1/4BP2/8/q5PP/1R5K b - -|a2b1 e4b1 c8c1 d7d1 c1d1
766|f|e2d4|8/8/8/2Rp1k2/p1nn4/P4P2/5K2/8 w - -|c5d5 f5e6 d5d4
767|1|e6d6|8/8/3K4/8/3k4/p7/P7/8 b - -|d4c3 d6e5 c3b2 e5d4 b2a2 d4c3 a2b1
767|Pq1|f2f4|8/p7/8/2pk2K1/5P2/8/P7/8 b - -|c5c4 f4f5 c4c3 f5f6 c3c2 f6f7 c2c1q
767|d|a1a3|3q1rk1/5p2/1p4pp/1Q2p3/P2b4/R4PP1/5P2/3R2K1 b - -|d4f2 g1f2 d8d1
767|i3|f5f3|8/1p6/pr2k3/6pp/P3K3/1P3R1P/5PP1/8 b - -|b6b4 e4e3 b4b3
768|MC|e8e7|6k1/R3rppp/4b3/8/4P3/5PP1/3r2PK/8 w - -|a7a8 e6c8 a8c8 d2d8 c8d8 e7e8 d8e8
768|MO|f1f2|3r4/4Qp1k/1R4pp/8/3P4/3bPB2/r4RPP/6K1 b - -|a2a1 b6b1 a1b1 f3d1 b1d1 f2f1 d1f1
768|cD|c1c4|8/5k2/2p2n1p/5p2/1Pq5/8/K2p4/3B2Q1 w - -|d1b3 c4b3 a2b3
768|i3|b7f7|8/p4r1p/3k4/R2p2p1/3Pp1P1/1P5P/P2K4/8 w - -|a5a6 d6d7 a6a7
769|MxC|e2f1|r4rk1/1R1Q1R1p/p3p1p1/8/4P3/8/P5PP/q4B1K b - -|a1f1 f7f1 f8f1
770|M|e7f6|r3r1k1/2q2pp1/p1np1b1p/1p6/2P3b1/3Q1NP1/P1B2P1P/RN2R1K1 w - -|d3h7 g8f8 h7h8
770|f5|e4f3|8/8/6k1/5pp1/7p/5K1N/8/8 b - -|g5g4 f3g2 g4h3
770|q|f8g7|4K3/6Q1/6k1/5p2/8/8/P7/8 b - -|g6g7 a2a4 f5f4 a4a5 f4f3 e8d7 f3f2
771|MC7|f8f4|7k/3q2pp/8/8/5r1P/6P1/6K1/R7 w - -|a1a8 d7d8 a8d8 f4f8 d8f8
772|MaP|f6g7|3r1rBk/6qP/pp4pQ/2p1np2/3p2p1/3P4/PP3P2/2KR3R w - -|h6g7 h8g7 h7h8q
772|M|f6c6|3rr1k1/pR3pp1/2q4p/2p5/2Q5/6Pb/4PP1P/1R4K1 w - -|c4f7 g8h8 f7g7
773|M2O|g8g6|3n3k/5p2/p3rPrB/1pppP3/3P3R/P7/1P4PP/6K1 w - -|h6g7 h8g8 h4h8
773|MO|e7f6|6k1/2R2b2/2B2Kpp/8/6PP/4r3/8/8 b - -|e3e6
773|M|e2d2|4r2k/R1R4p/6b1/8/7n/2P5/PP1K4/8 b - -|h4f3 d2c1 e8e1
773|M|f7f6|r1b1r1k1/p3b1n1/2p1pq1Q/3p2N1/3P3P/2P5/PP3PP1/R3K2R w KQ -|h6h7 g8f8 h7h8
773|Pr3|g4g3|8/8/8/8/8/3kppR1/8/4K3 b - -|f3f2 e1f1 d3d2 g3g5 e3e2 f1f2 e2e1q
773|f|d7d5|6k1/p6p/7p/3r1B2/8/1P6/P1P3P1/6K1 w - -|f5e6 g8f8 e6d5
774|M|c8d7|r3k2r/pp1b1pp1/2q1p3/3p2B1/1Q2n2P/4P3/P3BP2/R4RK1 w kq -|b4e7
775|M2|h5h4|6k1/1pp1r3/p2p3p/3P4/2PbPpBq/PP3P2/3N2QP/7K w - -|g4e6 g8h8 g2g8
775|MC|g8h8|3r1n1k/5Qpp/2p5/2Pp3n/3P4/4q2P/6B1/5R1K w - -|f7f8 d8f8 f1f8
775|Mc|e8c7|R4bk1/1rn1pp1p/2Np2p1/1Pp5/4PPP1/2B5/1P4P1/6K1 w - -|c6e7
775|MsC|e3d3|3r2k1/p4ppp/8/8/2Pp2q1/3r4/P4QPP/5R1K w - -|f2f7 g8h8 f7f8 d8f8 f1f8
775|M|g1f1|1k2r3/pp2r3/2n5/2p3Q1/8/2P2PPP/PP4B1/5K2 b - -|e7e1 f1f2 e8e2
776|MhC|e6c8|2Q5/1p6/7p/pk1pP3/3q4/1P6/P5PP/R6K b - -|d4a1 c8c1 a1c1
776|Ms|c8c3|6k1/5ppp/4b3/8/3q1n2/1PrB1Q2/P2K1PPP/4R3 w - -|f3a8 c3c8 a8c8 e6c8 e1e8
778|5|c4c5|8/8/p6k/2P4p/3npN2/1P3p1P/1P3P2/6K1 b - -|d4e2 g1f1 e2f4
778|M|b7c6|2kr3r/p4ppp/2pBq3/4b3/8/8/P4PQP/3R2K1 w - -|g2c6
778|P3|b2b3|8/1K1k4/1P1P4/2P3p1/6Pp/1r5P/8/8 w - -|c5c6 d7d6 c6c7 b3c3 c7c8q c3c8 b7c8
778|d|f5c8|2B2nk1/4qp2/1p4p1/4b3/4Q3/1P2B1PP/7K/8 b - -|e5g3 h2g3 e7e4
779|a|a8g8|6rk/pp3p1p/2p4R/3p4/3PqP2/4P1r1/PP1Q4/2K4R w - -|h6h7 e4h7 h1h7 h8h7 d2h2 g3h3 h2h3
780|M4|d6e7|2bk4/4b3/p1B5/1p1P1p1p/1P3Pp1/P3B1K1/7P/8 w - -|e3b6
780|MC|d4d3|1k6/ppp2p2/5np1/5N2/1qn1P3/2Nr2P1/PP5R/1K6 w - -|h2h8 f6g8 h8g8 b4f8 g8f8 d3d8 f8d8
780|f5|e3f2|8/8/8/4k2p/4pp2/7P/3N1K2/8 b - -|e4e3 f2e2 e3d2
781|MR|c1b1|6k1/5pp1/4b2p/1P6/4P3/2N2nPP/1r6/1R3B1K b - -|b2h2
781|MsC|c8g4|r5k1/ppp2ppp/8/4r3/3q2b1/2N2Q2/PP4PP/R4R1K w - -|f3f7 g8h8 f7f8 a8f8 f1f8
781|MxC|c3d5|r5k1/pb2r1pp/1p2R3/3N4/1q6/7Q/PP3PPP/4R1K1 b - -|b4e1 e6e1 e7e1
781||h6d6|8/8/2kR4/p7/P7/6K1/7p/8 b - -|c6d6 g3h2 d6c5 h2g1 c5b4 g1f1 b4a4
782|3|f6f5|8/8/r5k1/PR3p1p/5ppP/8/6PK/8 w - -|b5b6 a6b6 a5b6
782|MR|e1e4|4Q3/p5rk/1p6/4p3/3nR3/7P/PP3P1K/8 b - -|d4f3 h2h1 g7g1
782|MsC|c7c8q|2Q1r3/pB2qp2/6pk/5b1p/8/8/PQ3PPP/2R4K b - -|e7e1 c1e1 e8e1
782|ev4|c5b4|8/4bbp1/3k4/4p1P1/1p2P3/7B/2KB4/8 w - -|d2b4 d6c7 b4e7
783|M|c7c6|8/5ppp/1QRbk3/1n1p4/q2P4/5N1P/1B3PP1/6K1 b - -|a4d1 f3e1 d1e1
783|f|h6h3|6k1/5pp1/1p4r1/r1np1N2/4p3/4P2q/P3R1P1/RQ4K1 w - -|f5e7 g8h7 e7g6
783|p3|e6g6|8/pp1k2p1/3p2r1/6P1/5PR1/P7/8/2K5 w - -|f4f5 g6e6 f5e6
783|p4|e5a1|8/8/6p1/8/1pk1P1P1/p7/2K5/B7 b - -|b4b3 c2d2 b3b2 a1b2 a3b2
784|M|c1d1|5rk1/p1Q2ppp/8/4p3/2Pq4/3P3P/P1r2PP1/R2R2K1 b - -|d4f2 g1h2 f2g2
784|c7|e4h4|8/8/6pk/5pr1/7Q/7K/8/8 b - -|g5h5 h3g3 h5h4
785|D3|f5g5|2k5/ppp5/2p3P1/6rp/1P3p2/8/P4R2/6K1 w - -|f2g2 g5g6 g2g6
785|MhC|c2e4|1r5k/6pp/3Q1pq1/1N1Pn3/4b3/P3B2P/1r2B1P1/R6K w - -|d6b8 g6e8 b8e8
785|Mh|g7h8|3r3k/pp3p2/2n4r/2p1p3/3pB2R/3P1P1P/PPP4K/6R1 w - -|h4h6
785|M|d6d5|2R5/pp4pk/7p/3Q4/7P/P5PK/1P2qr2/6R1 b - -|f2h2
785|M|d8c8|2k5/1ppr2pp/p6n/3p2Q1/3P4/1P3R2/P2N1PPK/3qr3 w - -|f3f8 e1e8 f8e8 d7d8 g5d8
785|M|e1c1|r2k1b1r/pp3ppp/2p1p3/4Pb2/1nP5/N7/PP1B1PPP/2KR1B1R b - -|b4a2
785|r|e1g1|2k3r1/p1p4p/5p2/8/1Pp5/P3P1r1/7N/2R3RK b - -|g3g1 c1g1 g8g1 h1g1 c4c3 g1f2 c3c2
785||c6c8|r1R3k1/5pp1/6b1/7p/3BP1B1/5PP1/r2n3P/3R2K1 b - -|a8c8 g4c8 d2f3
786|MB|b2c3|r3kbnr/1p3pp1/2p1p2p/1p1p1b2/3P4/P1P1PNB1/3N1PPP/2KR1B1R b kq -|f8a3
786|Mh|f8f7|r6k/p1p2r1p/1bQp1p2/8/4P3/1N3q2/P4PRP/7K w - -|c6a8 f7f8 a8f8
786|M|b2a1|rnb3kr/ppp4p/3p1p1Q/2b5/8/4PN2/P1P2PPP/qN2KB1R w K -|f1c4 d6d5 c4d5 c8e6 d5e6
786|Pq1|g5g4|8/5p2/6p1/3K4/6k1/2P5/8/8 w - -|c3c4 g6g5 c4c5 g4f4 c5c6 g5g4 c6c7 g4g3 c7c8q
786|e3|c4c2|8/3R1p2/4p3/2k1Pp1p/p4P2/K5P1/2r4P/8 w - -|d7c7 c5d4 c7c2
786|v|c6c1|2r2k2/pp3ppp/8/8/1P6/P3R3/5PPP/2q1Q1K1 w - -|e3e8 c8e8 e1c1
787|7|f5f4|8/8/5p1q/8/4kR2/2P3p1/PP6/K4R2 b - -|h6f4 f1f4 e4f4
787|M2O|d6f8|2kr1B2/pp1b1pQp/2n5/8/P7/8/1PP2PPP/3K1B1R b - -|d7g4 d1c1 d8d1
787|MdP|a7a8q|Q7/8/8/5k2/2b1p3/3p2Pp/5P1P/5K2 b - -|d3d2 f1g1 d2d1q
788|MB|e7d5|3R4/k1p2p2/p1P2n2/3Nb3/1P2P1p1/P5Pb/7P/6KB b - -|e5d4 d5e3 d4e3
788|P|d5e4|8/p6p/1p3B2/2p2PP1/2n1k3/4p3/P2pK2P/8 w - -|g5g6 h7g6 f5g6 e4f5 g6g7 f5f6 g7g8q
788|f|f3g4|r7/5kpp/1pp5/p2nP3/5PK1/P1B5/1P4P1/3R4 b - -|d5e3 g4f3 e3d1
789|M|b5b4|6r1/1Q6/p7/k1pP4/1p6/KBP4P/4q1b1/8 w - -|c3b4 c5b4 b7b4
789|M|d7d8q|2QQ4/pp3pkp/5q2/5pp1/1b3B2/4Pp1K/6rP/7R b - -|g5g4
789|M|g8h7|1R6/p4ppk/8/5P2/7p/5Q2/3r2qP/4K3 w - -|f3h5
790|M|f1e2|N2k1bQ1/pp1n3p/3p2p1/7q/8/8/PPPPBP2/R1BK4 b - -|h5h1 e2f1 h1f1
791|M6|d8d3|8/5ppk/4P2p/5P1P/1P4P1/p2Q4/K1P5/2q5 b - -|c1b2
791|f|g1f2|2r5/p3k3/1p1p1br1/1RnPp1p1/P1P1PpN1/5P2/3N1KP1/2R5 b - -|c5d3 f2f1 d3c1
791|if|c7b7|r3r3/pk6/1p6/5Npp/2R5/1P6/P2P1PPP/6K1 w - -|f5d6 b7b8 d6e8
791||e5f6|1r4k1/p4pp1/1rb1pP1p/q2p4/1b5B/2NBP3/PPQ2PPP/1R2K2R b K -|b4c3 c2c3 a5c3 b2c3 b6b1 d3b1 b8b1
792|Ms|g1h1|5r2/1pR2p2/p2p2k1/5n2/2B5/4b3/PP4PP/5R1K b - -|f5g3 h2g3 f8h8
792|af|a3e7|3r2k1/pp2Bp1p/1n6/4P3/2P5/1P6/P5PP/1B1r1RK1 b - -|d1f1 g1f1 d8d1 f1e2 d1b1
792|cD|g4f4|5r2/8/2p2b1k/8/ppBPpQ2/8/PPPK2P1/7r b - -|f6g5 f4g5 h6g5
792|fhr|c6c5|4r1k1/3R2N1/p4p1p/Pbp1pP1P/3n2PK/8/4n3/R7 w - -|g7e8 d4f3 h4h3 b5d7 e8f6 g8g7 f6d7
792|f|g7f5|2b3k1/p1pq3p/1p1p2p1/3P1n2/2P3N1/PP4PP/6B1/5QK1 w - -|g4f6 g8g7 f6d7
792|x|g7f7|1k3r1R/5r2/4p3/4P3/1pqP1Q2/2p1KN2/5P2/8 w - -|h8f8 f7f8 f4f8
793|MxC|a8e8|4r1k1/p1p2ppp/1pQp1q2/3Pr3/8/8/PPP2PPP/3RR1K1 w - -|c6e8 e5e8 e1e8
794|1|c6c7|8/k1K4p/8/5pp1/2P5/6P1/7P/8 b - -|f5f4 g3f4 g5f4 c4c5 f4f3 c5c6 f3f2
794|M|f1f2|5rk1/1b1n1ppp/p1qpp3/2p3P1/2P5/1P2P1P1/P1QB1R1P/3R2K1 b - -|c6h1
794|f|g4h3|r1bq2k1/ppp2p2/3p2pp/4n3/2PB4/6PB/PP1Q1P1P/R4RK1 b - -|e5f3 g1g2 f3d2
795|D5|d5e4|8/6n1/5p2/5P1P/4k1K1/8/8/8 w - -|h5h6 g7f5 h6h7 f5h6 g4h5
795|e|d8e8|r1k1qnr1/pp6/2p2p2/2p2P1p/6n1/3B2P1/PPP1R2P/5R1K w - -|e2e8 c8c7 e8a8
796|d|c5d6|3rk3/1pRb4/3Qp2p/pB1pn3/P6P/5P2/1P3P2/5K2 b - -|d7b5 a4b5 d8d6
796|z1|g6h5|8/8/4p3/1p2p2k/p1p1P1pP/P1P5/1P3K2/8 w - -|f2g3 h5h6 g3g4
797|M|f2g3|4r1k1/p2R4/1p2p3/3pP1q1/8/PQ2P1Pp/1P6/5RK1 b - -|g5g3 g1h1 g3g2
797|f|b8b7|8/1Q3K2/8/2p2n2/2P5/1P6/6p1/7k b - -|f5d6 f7f6 d6b7
798|1|h6h5|8/8/8/4k2K/8/p7/P7/8 b - -|e5d4 h5g4 d4c3 g4f3 c3b2 f3e2 b2a2
798|MC|b8b3|5nk1/q2b2p1/5r1p/3PR3/2P5/1R6/1PB2PPP/3Q2K1 b - -|a7f2 g1h1 f2f1 d1f1 f6f1
798|MO|f8d8|3r3k/6rp/5bp1/1p3p2/q3p3/6PR/B2Q3P/3R3K w - -|d2d8 f6d8 d1d8 g7g8 d8g8
798|Mk|d7f6|r2q1rk1/4bpp1/b1p1pn1p/p5N1/2p1NPPP/4P3/P1QPB3/R3K2R w KQ -|e4f6 g7f6 c2h7
798|MsC|h5g6|2r3kr/2q2p1p/3p2P1/p2P2P1/1p1Q1R2/8/PPP5/1K5R b - -|c7c2 b1a1 c2c1 h1c1 c8c1
798|M|g1h2|6k1/R7/1p4p1/3P4/3p3p/1P4nP/P2Q3K/5q2 b - -|f1h1
799|MA|b1a2|2r2r1k/5Bp1/6P1/4PPNp/3Rn3/8/KP1n3P/4R3 b - -|c8a8 d4a4 a8a4
799|P4|e5d4|8/8/P2p2Kp/3P4/2Bk4/4b3/5p1P/8 w - -|a6a7 d4c4 a7a8q
799|Pq1|g2f3|8/8/6p1/8/1K6/5k2/P7/8 w - -|a2a4 g6g5 a4a5 f3f2 a5a6 g5g4 a6a7 g4g3 a7a8q
799|f|d7c6|r4rk1/4p1bp/npqn1pp1/3N4/2pP4/P3PP2/1P4PP/R1BQ1RK1 w - -|d5e7 g8f7 e7c6
799|pf|h1f1|8/2kN2b1/p2p1pP1/1p1Ppn2/8/2P5/PPK5/5R2 b - -|f5e3 c2d3 e3f1 d7f6 g7f6
800|Mh|e1e4|5rk1/Q6p/1P2p1p1/4Ppq1/P3R3/8/5PPP/2R3K1 b - -|g5c1 e4e1 c1e1
802|MsC|d6e5|k4r2/4nqpp/8/4Q3/4P3/P7/1P3PPP/R5K1 b - -|f7f2 g1h1 f2f1 a1f1 f8f1
802|d|e3e5|r4rk1/pp2q1pp/2p1b3/2n1Qp2/8/2N4P/PPP2PP1/1K1R1B1R b - -|e6a2 c3a2 e7e5
802|p|e2h5|3r1r1k/p6p/4n1p1/2p1Pp1q/2P2P2/1P1p2R1/PB1Q2RK/8 w - -|g3h3 h5h3 h2h3
803|Mr|d6e5|6k1/6r1/5Rp1/3pb3/3q4/8/K7/5R2 w - -|f6f8 g8h7 f1h1 e5h2 h1h2 d4h4 h2h4
803|m|f6d4|r3k2r/pp3pp1/2n1p2p/8/1b1q4/2N2B2/PP3PPP/2RQK2R w Kkq -|f3c6 b7c6 d1d4
804|MaO|c5b7|3r2k1/1Np4p/p1p5/4P1pb/2P2p2/1P5P/P4RP1/3rRK2 b - -|d1e1 f1e1 d8d1
804|MsC|f1f4|3r3k/7p/p3R1p1/1p6/3q1R2/P1N1p2Q/1PP3PP/7K b - -|d4d1 c3d1 d8d1 f4f1 d1f1
804|d|d6b8|1bb2rk1/4rp1p/p5pP/1p1P4/2p1N1P1/P7/1PP5/3BRRK1 w - -|e4f6 g8h8 e1e7
804|q|a7a8q|QK6/1b5p/2p3p1/2P5/7k/8/8/8 b - -|b7a8 b8a8 g6g5 a8b7 g5g4 b7c6 g4g3 c6b7 g3g2
805|MB|c4a2|5b1r/2k2p1p/4p1p1/3n1b2/3P4/4PN2/B2B1PPP/2KR3R b - -|f8a3
805|f|g5e7|5rk1/pp2Bppp/2qp4/8/P3n3/7P/6P1/RB3Q1K b - -|e4g3 h1g1 g3f1
806|P|f6a6|8/5K2/R5p1/1k4P1/p7/8/8/8 b - -|b5a6 f7g6 a4a3 g6f7 a3a2 g5g6 a2a1q
806|e|f7f6|3r4/1p4p1/5k2/4b3/4p1K1/P1PpBp1P/1P3P2/3R4 w - -|e3g5 f6e6 g5d8
806|v|c4c5|8/2kp4/1Rb3pp/2K5/5P1P/6P1/8/8 b - -|d7d6 c5b4 c7b6
807|M2O|e4d3|rnbqr3/ppppb1kp/6p1/8/3P4/3Q4/PPP2PPP/RNB1KB1R b KQ -|e7b4 e1d1 e8e1
807|ME|f1g1|2r2Bk1/5ppp/8/p2P4/2N1n2b/1P5n/P1Q1B1PP/2R3RK b - -|h3f2
808|Pqh|c1e3|8/1p3p2/4p3/8/7P/2k1qK2/8/8 w - -|f3e3 b7b5 h4h5 c3c2 h5h6 b5b4 h6h7 b4b3 h7h8q
808|q6|f2h4|8/7Q/p4pp1/6k1/2P4q/PK6/8/8 w - -|h7h4 g5h4 c4c5 g6g5 c5c6 g5g4 c6c7
809|1|g7g6|8/8/6K1/7p/5k1P/8/8/8 b - -|f4g4 g6f6 g4h4 f6f5 h4g3
809|M2O|e7c7|r1b1kb1r/ppq2ppp/8/3p4/8/1P6/P1PPBPPP/RN1KR3 w kq -|e2b5 e8d8 e1e8
809|M|a2b2|6k1/R7/6Kp/2n5/p7/4P3/1r3P2/8 w - -|a7a8 b2b8 a8b8
809|M|b2f6|6k1/5p1p/1p2bqpP/2p5/2P1Q3/1P4P1/5rBK/8 w - -|e4a8 e6c8 a8c8 f6d8 c8d8
809|P6|b6b5|8/8/K7/PQ3k2/2q2p2/8/8/8 b - -|c4b5 a6b5 f4f3 a5a6 f3f2 a6a7 f2f1q
809|Pq1|b5c4|8/8/1p3p2/5K2/2k3P1/8/8/8 w - -|f5f6 b6b5 g4g5 b5b4 g5g6 b4b3 g6g7 b3b2 g7g8q
810|4|e4f5|8/8/p7/1p3B2/1K3p2/2p2P2/P2k4/8 b - -|c3c2 f5c2 d2c2
810|Mh|f2g3|6k1/1p3ppp/pPp5/2Pp1Qb1/P2P3r/B3RpP1/8/6K1 b - -|g5e3 g1f1 h4h1
810|MsC|f6e5|2r3k1/5ppp/2q5/pp2b1P1/5R1P/1Q2B3/5P2/6K1 w - -|b3f7 g8h8 f7f8 c8f8 f4f8
810|Pq1|g3f4|8/6p1/5pp1/1K3p2/P4k1P/8/8/8 w - -|a4a5 f4e3 a5a6 f5f4 a6a7 f4f3 a7a8q
811|2f|h3h4|8/8/1p4k1/p1b2R2/P1P3PP/4p3/2n1K3/8 b - -|c2d4 e2e3 d4f5
811|MC|d2e4|3r2k1/p1R4p/1p3ppP/4p3/3nN3/8/PPP2PP1/2K5 b - -|d4e2 c1b1 d8d1
811|ME|g1e2|r1bqk2r/pp3ppp/3b1n2/2ppn3/8/1PP1P3/PB1NNPPP/R2QKB1R b KQkq -|e5d3
811|Mks|c8a6|rn1q1rk1/4bpp1/b1p1p2p/p7/1p1PN3/2PQ4/PPB1NPPP/R4RK1 w - -|e4f6 e7f6 d3h7
811|f|f1e1|4r2k/pp4bp/3Q2p1/8/3pq3/7P/PP3PP1/3RR1K1 b - -|e4e1 d1e1 e8e1 g1h2 g7e5 d6e5 e1e5
812|Pq1|h6g6|8/p7/6K1/8/1k6/8/7P/8 b - -|a7a5 g6f7 a5a4 h2h4 a4a3 h4h5 a3a2 h5h6 a2a1q
812|gd|a7b6|r2q1rk1/1pp1ppbp/1p4p1/3Pn3/2P3b1/2N2N2/PP2BPPP/R2Q1RK1 w - -|f3e5 g7e5 e2g4
813|1|a5a4|8/8/8/8/K7/pPk5/P7/8 b - -|c3b2 b3b4 b2a2 b4b5 a2b2 b5b6 a3a2
813|1|h5h6|8/8/5k1K/3p4/p1pP4/PpP5/1P6/8 b - -|f6f5 h6g7 f5e4 g7f6 e4d3 f6e5 d3c2
813|6|d1d5|6k1/5pp1/4p2p/2Pq4/p1Q3P1/7P/5PK1/8 w - -|c4d5 e6d5 c5c6 a4a3 c6c7
813|P1|d6e6|8/7k/4K1pP/3p1pP1/2p2P2/p1P5/P4P2/8 b - -|d5d4 c3d4 c4c3 d4d5 c3c2 d5d6 c2c1q
813|ad|b1b7|r2r2k1/pR3p1p/6p1/8/2bb4/6P1/P2B1PBP/4R1K1 b - -|d4f2 g1f2 d8d2
813|cD|e4h4|8/7k/p7/5p2/1p5q/1B4R1/P4P1K/8 w - -|g3h3 h4h3 h2h3
813|e|e6f7|4r1k1/ppp2b1p/3p1qpB/8/5P2/2P1Q2P/P1P3P1/4R1K1 w - -|e3e8 f7e8 e1e8 g8f7 e8f8 f7e7 f8f6
814|q3|b7a7|4r3/R7/8/2P1pp2/1PK2k2/2P5/P7/8 b - -|e5e4 a7h7 e4e3
815|ME|b4b5|r2qnrk1/2p3bp/bp1p2p1/1P1Pnp2/2P1p3/4P2P/3NNPPB/2RQKB1R b K -|e5d3
815|Mks|d5e3|r2q1rk1/pp3pb1/2p1b2p/6p1/1P1PNp2/2P1nN2/PBQ3PP/1B3RK1 w - -|e4f6 d8f6 c2h7
815|Mv|e7e8|Q3rk2/p4ppp/8/2p4n/3p4/3P2Bq/PPP2P2/R5K1 w - -|g3d6 f8g8 a8e8
815|P6|c7c4|6k1/6p1/5p1p/pP1p4/P1qp1P1P/6PK/8/2Q5 w - -|c1c4 d5c4 b5b6 c4c3 b6b7 g8f7 b7b8q
815|c|b7b6|r1b1k2r/p2q1ppp/1p3n2/3pp3/P7/4P3/1PPN1PPP/R2QKB1R w KQkq -|f1b5 d7b5 a4b5
816|MP|e4d3|3r2k1/3P1ppp/p7/np6/2r3P1/P2b1NBP/1PP5/2K1R3 w - -|e1e8 d8e8 d7e8q
816|Mh|e5c5|r7/pp2kpp1/4pnp1/1Bq5/2p3Pr/Q7/PP3P1P/2KR3R w - -|a3c5
816|Mks|c6d4|r2q1rk1/pbp1bpp1/1p2p2p/8/2PnN3/1P3P2/P1Q2P1P/RBB2RK1 w - -|e4f6 g7f6 c2h7
816|d|d1h5|rn5r/pppb4/3p1k1b/3P3Q/2B1P3/2N5/PPP3PP/R5K1 b - -|h6e3 g1h1 h8h5
816|iv|e7d7|3r1k2/pp1q2r1/5pB1/4p2Q/7R/7P/P1P2P2/5K2 w - -|h5h8 f8e7 h8g7
817|d|f3g5|r2q2k1/1p1bb1pp/p1n1pr2/3p2N1/3P4/2N1P2P/PPB3P1/R2Q1RK1 b - -|f6f1 d1f1 e7g5
817|e|f3f4|8/8/1p5k/p6P/PbP2K2/4p3/7R/8 b - -|b4d6 f4e3 d6h2
817|f|a1g1|r7/pp3k2/3b2n1/3P4/3P4/1P5B/PB2KP2/6R1 b - -|g6f4 e2f1 f4h3
818|M6|e4c2|8/5p2/4p3/4pk2/1p4pK/6Q1/PPq2P1P/8 w - -|g3g4 f5f6 g4g5
818|Mrs|c3e4|rnb1k2r/pp4p1/2pp4/4p1Bq/1PP1N1pN/3P2p1/P2QPbB1/1R3R1K b kq -|h5h4 g5h4 h8h4 g2h3 h4h3 h1g2 h3h2
818|M|f6f7|1k6/4RP2/1p6/2p4q/2pB4/2P5/PPB2R2/1K6 b - -|h5h1 f2f1 h1f1 e7e1 f1e1 c2d1 e1d1
819|MsC|f4c7|1r4k1/1pBR2p1/p3pr1p/2b5/4B2q/1QP1P3/PP3PPP/R5K1 b - -|h4f2 g1h1 f2f1 a1f1 f6f1
819|P6|a6b6|8/8/1K6/1Q6/P6p/8/4q3/5k2 b - -|e2b5 a4b5 h4h3 b6c7 h3h2 b5b6 h2h1q
819|P|c4c6|8/1KP5/2r3p1/6k1/7p/8/8/8 w - -|b7c6 h4h3 c7c8q
819|e7|e1f1|8/2k5/8/2p5/3p3q/P7/1P2R1P1/3R1K2 b - -|h4h1 f1f2 h1d1
819|p|c3h8|7b/8/4k1P1/p2p3N/P1p2K2/8/2P5/8 w - -|g6g7 h8g7 h5g7
820|Mr3|d3d2|6k1/5R2/pp4p1/2p4p/7P/1P6/P2rr1PK/5R2 w - -|f7f8 g8h7 f1f7 h7h6 f8h8
820|M|f6g4|r5k1/pp3r1p/2p1p1pQ/8/2q3n1/6P1/1P1RPPBP/3R2K1 w - -|d2d8 a8d8 d1d8 f7f8 d8f8
820|c|f8d6|r1b1k2r/pp1q1ppp/3b1n2/3pp3/P7/3BBP2/1PP3PP/RNQ2RK1 w kq -|d3b5 e8g8 b5d7
821|M2|d2d4|r3q1k1/pp1nb1p1/2p2n1p/3p4/3P4/5Q2/PPP2PPP/R1B1KB1R b KQ -|e7b4 e1d1 e8e1
821|MPC|e2d4|8/6kp/6p1/5p2/3N4/8/1pr2PPP/1R4K1 b - -|c2c1 b1c1 b2c1q
821|e|g5g6|8/n1r5/P2kp1R1/2p2p2/1pB2P2/1P1P2K1/R1P5/7r b - -|h1g1 g3f2 g1g6
822|MhC|b8b4|r5k1/5ppp/R3bq2/2Np1n2/1r6/1P6/2P2PPP/2R3K1 w - -|a6a8 b4b8 a8b8 e6c8 b8c8 f6d8 c8d8
822|MsC|c8c1|k7/pp3ppp/5n2/4Q1P1/3r4/5b1P/P2P3K/q1r1R3 w - -|e5e8 f6e8 e1e8 d4d8 e8d8 c1c8 d8c8
822|f|f2f3|5r2/p5pk/5p1p/3Q1p2/3P2q1/2P1PP2/P3K3/7R b - -|g4g2 e2d3 g2h1
822|vd|b2c1|3rr1k1/bpp2pp1/p6p/2P1P3/5P2/PP1n2N1/5P1P/2BR1R1K b - -|d3f2 f1f2 d8d1
823|D|f8e7|8/p1k1Q3/1p2p1p1/4P1P1/1P1p4/P4bP1/5qNK/8 b - -|c7c6 e7e6 c6b5
823|MW|c6b7|6R1/pk2qp2/1p2r1p1/8/2Q5/4P2P/5PP1/6K1 w - -|c4c8
823|MsC|g1h1|3r2k1/1p4pp/pn6/5Q2/3q4/2N5/PP2R1PP/7K b - -|d4d1 c3d1 d8d1 e2e1 d1e1 f5f1 e1f1
823|gd|c3e4|r2q1rk1/1p2bppp/p1np1n2/5PB1/4N3/3B4/PPP2PPP/R2Q1RK1 b - -|f6e4 d3e4 e7g5
823|gd|h6f5|r2q1rk1/2pn3p/pp1pp1p1/5nP1/2Pb1P2/2NB1R1P/PP5K/R1BQ4 w - -|d3f5 f8f5 d1d4
823|hD|a7a6|k7/8/rK4p1/6P1/8/8/8/8 w - -|b6a6 a8b8 a6b6 b8c8 b6c6 c8d8 c6d6 d8e8 d6e6
823|m|d8d4|r3k2r/pp2bppp/2n1pn2/8/3q4/2N2BPP/PP3P2/R1BQ1RK1 w kq -|f3c6 b7c6 d1d4
824|P5|e6f5|8/6k1/8/5KP1/1pp4N/8/1P6/8 b - -|c4c3 b2c3 b4c3 h4f3 c3c2 f3d4 c2c1q
824|f|d4c3|2k5/p7/1p6/5rp1/4N3/2p5/P3K1PP/8 w - -|e4d6 c8d7 d6f5 c3c2 e2d2 c2c1q d2c1
825|M|h6f7|r1bq1rk1/1pp2npp/1p1p4/n5NQ/3pP3/8/PPP2PPP/R1B2RK1 w - -|h5h7
826|5|b4d5|8/8/8/2pN2p1/3p1k1p/1p3P1P/P3KP2/8 b - -|f4e5 a2b3 e5d5
826|M2|a4b3|3rkb1r/3b1p1p/p4p2/1p6/4p3/1B6/PPP2PPP/RNBK3R b k -|d7g4 d1e1 d8d1
827|M7|h7h8|7k/pp4R1/5rRp/3p4/8/2P4P/qP3PP1/6K1 w - -|g7g8 h8h7 g6g7
827|MfC|c6f6|6k1/pb3ppp/1p3qr1/2p5/P1P2Q2/1P1P1P2/6PP/5RK1 w - -|f4b8 b7c8 b8c8 f6d8 c8d8
827|M|d6c5|2r3k1/2r2p1p/4p1pQ/2q5/1p1nP1N1/5P1P/2p2KP1/R4R2 w - -|g4f6 g8h8 h6h7
827|zP1|g3h4|8/5k2/8/1p2p1Pp/1P1pP2K/P2P4/8/8 b - -|f7g6 a3a4 b5a4 b4b5 a4a3 b5b6 a3a2 b6b7 a2a1q
828|M|d8f6|7k/R2b2p1/5qP1/1p1p4/3P1bP1/6P1/1B5K/8 w - -|a7a8 f4b8 a8b8 d7c8 b8c8 f6d8 c8d8
828|fr|a2c2|6k1/2n5/2P5/p7/8/7P/2r3P1/3R3K w - -|d1d8 g8h7 d8d7 h7g6 d7c7
829|MB|f3h4|r6r/ppp1k2p/1nn2p2/4pb2/1bP4N/1PN5/P2BBPPP/2KRR3 b - -|b4a3
829|g|d8d7|r4rk1/pp1qbppp/4pn2/1Q1p2B1/8/7P/PPPN1PP1/R3R1K1 w - -|b5d7 f6d7 g5e7
830|MA|a8e8|4r3/p1R1Nrpk/1p2pp2/8/3P1P2/6P1/bP3K2/2R5 w - -|c1h1
830|MW6|b6c5|3Q4/8/2q1p3/ppk2p2/8/4PPP1/P5K1/8 w - -|d8d4
830|MhC|e1e8|4R3/5kpp/p7/q2r4/1p6/7Q/1P3PPP/3R2K1 b - -|d5d1 e8e1 d1e1
830|e|f1e1|4r3/1pk2p1p/p2p1p1r/P1pR4/4P3/5QPq/1PP2P1P/4R1K1 b - -|h3h2 g1f1 h2h1 f3h1 h6h1 f1g2 h1e1
830|e|g3g4|7r/4n3/p2kp3/3pN3/3Pb1P1/2P1R3/1P6/3B2K1 b - -|h8h1 g1f2 h1d1
831|1|f6f7|5k2/5P2/4K3/7p/6p1/6P1/8/8 b - -|h5h4 g3h4 g4g3 h4h5 g3g2
831|M|c6d6|3R4/k1p3pp/pp1r2q1/3Qpp2/8/6P1/PP3P1P/6K1 w - -|d8a8
831|P6|b1b5|8/KP6/8/Pq5p/5k2/7P/8/8 w - -|b7b8q b5b8 a7b8
831|gd|c6e5|2kr1bnr/ppp2ppp/8/3qn3/6b1/5N2/PPPPB1PP/RNBQ1RK1 w - -|f3e5 d5e5 e2g4
832|MxC|a1e1|r2kr3/pppb1p1p/6p1/3P4/1qPQ4/1P2RB2/P4PPP/4R1K1 b - -|b4e1 e3e1 e8e1
832|qh|e3g5|8/8/7K/2p3b1/1pP5/1P5P/4k3/8 w - -|h6g5 e2d1 h3h4 d1c2 h4h5 c2b3 h5h6
832|r1|e3d3|8/6pp/8/pppk4/5PPP/PP1K4/8/8 b - -|c5c4 b3c4 b5c4 d3e3 c4c3
833|1|e6d7|8/3k4/2p5/p1P3p1/P2K2Pp/7P/8/8 w - -|d4e5 d7e7 e5f5
833|MsC|a8d8|3r2k1/p4ppp/5b2/2pQ4/3p1N2/8/PqP2PPP/4R1K1 w - -|d5d8 f6d8 e1e8
833|MxC3|b2c2|2r3k1/5ppp/8/1p2Pp2/1P1P4/8/2R2PPP/r1R3K1 b - -|a1c1 c2c1 c8c1
833|MxC|c3d3|6k1/1p3ppp/p3p3/6PP/PP1q1r2/3r4/2RQ1P2/3K4 w - -|c2c8 d4d8 c8d8 d3d8 d2d8
833|M|f4e3|2r1kr2/p7/1p2p1p1/q7/8/3Rb2Q/PP3PB1/5K2 w - -|h3e6
833|c|b6c4|6k1/6b1/6p1/pNp5/P1n1P3/5P2/1p6/1K1B4 w - -|d1b3 g8h7 b3c4
834|Mas|e2d2|6k1/7p/p4ppq/1p2p3/1P6/P2pP1Q1/3R1PP1/2r2NK1 b - -|c1f1 g1f1 h6h1
834|c|f6g4|6k1/pp4p1/6bp/2pq1p2/6n1/PPB5/3N3P/2R2BK1 w - -|f1c4 g4e3 c4d5
834|fP7|e6e7|8/3KP1Q1/8/3P4/8/4r1pk/8/4r3 b - -|e3e7 g7e7 e1e7 d7e7 g3g2 d5d6 g2g1q
835|P5|e4f3|8/p7/1p1n2K1/4p2P/8/5kP1/P7/8 w - -|h5h6 e5e4 h6h7 e4e3 h7h8q
835|c|h7b7|8/1R6/r1p2k2/1p1p1P2/1p1P4/3B2K1/5P2/8 b - -|a6a3 b7c7 a3d3
836|Mk|h7h6|r2q1rk1/pppbbpp1/4pn1p/6N1/3PN3/P2Q4/1PP2PPP/R3KB1R w KQ -|e4f6 g7f6 d3h7
836|Mx|e5e6|2r1k3/4q3/p3R3/1p6/4Q3/8/PP3PPP/6K1 b - -|c8c1 e4e1 c1e1 e6e1 e7e1
836|fh|a5b5|5rk1/2p1bppp/2N5/1rnq4/P2p4/2P5/3P1PPP/RN3RK1 w - -|c6e7 g8h8 e7d5
837|MC|e8a8|r6k/1p2Q1pp/5p2/p7/q7/7P/5PP1/3R2K1 w - -|d1d8 a8d8 e7d8 a4e8 d8e8
837|MvsC|e8e5|r4nk1/pp3ppp/2p3n1/3prQ2/3q4/P4RNP/2P3P1/5R1K w - -|f5f7 g8h8 f7f8 g6f8 f3f8 a8f8 f1f8
837|p|d4a1|8/8/3Kp3/4Pk1P/n7/1p6/8/B7 b - -|b3b2 a1b2 a4b2
838|MaP|c1b1|8/1r3pk1/2p4p/2Bb2p1/3R4/P4P2/1pP3PP/1K6 b - -|d5a2 b1a2 b2b1q
838|Ms|e4g3|r1b2Nk1/1p2qpp1/p1pb3p/4p3/8/P2QP1n1/1PP2PPP/R3K2R w KQ -|d3h7 g8f8 h7h8
838|MxC3|d7c7|1Rr4k/2r3pp/8/p3p3/P2p4/8/5PPP/2R3K1 w - -|b8c8 c7c8 c1c8
838|z1|d7d6|8/8/3k1p2/1p1P1p1p/1P3P1P/2K5/8/8 w - -|c3d4 d6d7 d4c5
839|Mv|h2h3|r3k2r/ppq2pp1/2nbb2p/2pp4/3P2n1/2P2N1P/PP1N1PP1/R1BQRBK1 b kq -|d6h2 g1h1 g4f2
839|P1|g4h4|8/8/7K/6pP/7k/8/8/8 w - -|h6g6 g5g4 h5h6 g4g3 h6h7 g3g2 h7h8q
839|d|d2g5|4n1k1/3q1pp1/3b2p1/1p1Q2B1/3P4/2PN3P/6P1/6K1 b - -|d6h2 g1h2 d7d5
839|m|d8d4|r3k1nr/ppp2ppp/2n1p3/8/3qB3/6P1/PPPQ1P1P/R3K1NR w KQkq -|e4c6 b7c6 d2d4
839|p|g7g6|r1b1kbnr/ppp2p1p/2np1qp1/4p1BQ/4P3/3P1N2/PPP2PPP/RN2KB1R w KQkq -|g5f6 g6h5 f6h8
840|M6|h6g6|8/6p1/4pqk1/8/6P1/6K1/5P2/7Q w - -|h1h5
840|MH|g2f3|4r1k1/5pp1/5b2/p1BP3p/1pP3n1/1P1P1BPK/P3r3/2R3R1 b - -|e2h2
840|Mks|e6d4|r4rk1/1b2qpp1/7p/4p3/p2nN3/P2Q2P1/1PB4P/N1K3R1 w - -|e4f6 e7f6 d3h7
840|M|c3d5|4r2k/1p2r1p1/p2q1p1p/3N4/2PB2Q1/7P/P4PP1/3R2K1 b - -|e7e1 d1e1 e8e1
840|M|e4c5|2kr4/pppr1b2/2p1qPp1/2N4p/5R2/3P3P/PPPQ2P1/1K3R2 b - -|e6a2 b1c1 a2a1
840|M|f2f4|8/3Q1ppp/4pk2/1p2N3/4bP2/qP4P1/P6P/5BK1 b - -|a3c5 d7d4 c5d4
840|P1|b5a5|8/8/8/K7/pP6/k7/8/8 b - -|a3b3 b4b5 a4a3 b5b6 a3a2 b6b7 a2a1q
840|m|d1d7|r4rk1/1ppRppbp/p4np1/4n3/2B5/2N1BQ1P/PPP2PP1/5RK1 b - -|e5f3 g2f3 f6d7
841|5|b5a4|8/3k2pp/3Nnp2/2P5/K6P/P7/2P2P2/8 b - -|e6c5 a4b5 d7d6
841|c|e3f4|2kr3r/1pnqbpp1/pBb1p2p/3pP2P/5QP1/2N2P2/PPP3B1/2KR3R b - -|e7g5 f4g5 h6g5
842|Mks|e2e1|5r1k/1p4pp/8/p2B2B1/2Pq1PRN/1P1n3P/P5PK/4r3 w - -|h4g6 h7g6 g4h4
842|m|a1d4|r3kb1r/ppp1pppp/2n5/8/3q4/1P3B2/P1P2PPP/2BQ1RK1 w kq -|f3c6 b7c6 d1d4
842|m|d5d4|r3kb1r/pp2pppp/2n2n2/8/3q1B2/5B2/PP3PPP/RN1QK2R w KQkq -|f3c6 b7c6 d1d4
842|q4|e4e3|b7/P7/8/1K1p4/3P1P2/4k3/8/8 w - -|f4f5 e3d4 f5f6 d4e5 f6f7
842|z1|f4f5|8/5p2/4p3/1p2PP2/1P6/5K1k/8/8 b - -|e6f5 e5e6 f7e6
843|M7|e5e6|8/4Q3/p3P1pk/2P2r1p/P6P/6P1/6K1/5r2 b - -|f5f2 g2h3 f1h1
843|gd|d8f6|r3r1k1/1p3ppp/p4q2/b1pPn3/P3P1b1/2N2N2/1PQ1B1PP/R4RK1 w - -|f3e5 f6e5 e2g4
843|hD|f7d7|7r/p1kR3p/Q1pp4/2q5/4P3/1P1P4/PKP3PP/8 b - -|c7d7 a6b7 d7e6
843|p4|g7h8|7b/8/7P/p1k1p1P1/8/8/8/7K w - -|g5g6 a5a4 g6g7 h8g7 h6g7
843|v|f3d4|r1r3k1/5pp1/p1R1p2p/1p2P3/1P1N4/P1n5/5PPP/R5K1 b - -|c3e2 d4e2 c8c6
844|MW6|d3e4|8/6pk/6p1/8/3PK3/4Q1PP/8/5q2 b - -|f1f5
844|M|h3g2|3k4/3n4/3Q1p1q/4pP2/4P3/3P2R1/5BK1/1r6 b - -|h6h1
844|h|f6f7|8/5K2/8/8/1N6/p1k5/P7/8 b - -|c3b4 f7e6 b4c3 e6e5 c3b2 e5d4 b2a2 d4c3 a2b1
844|q1|d6e5|8/5p2/1K3p2/4k1p1/P5P1/8/8/8 w - -|a4a5 f6f5 a5a6
845|MC|c1d1|2kr4/pp5p/2p3p1/2P2p2/PP1r4/1Q3P2/2B2qPP/R2R3K b - -|d4d1 a1d1 d8d1 c2d1 f2e1
845|MW|c6e8|4B2k/p5p1/1q5p/3PK3/2P1Q3/7P/1p4P1/1R5R b - -|b6f6
845|Mk|d4f5|r4rk1/ppb2ppp/3qp3/P2pnN2/8/2P2B1P/1P3PP1/R1BQ1RK1 b - -|e5f3 g2f3 d6h2
845|aP|h5h7|3k4/p1rP1q1r/1p1Q1p2/4p1p1/8/2P1Pb2/PP1R1P2/2K2R2 w - -|d6c7 d8c7 d7d8q
845|g|b6b5|1r1k4/1P1b3p/B2P2p1/1R2p3/8/7P/6P1/7K b - -|d7b5 a6b5 b8b7
845|m|d8d4|r3kb1r/1p3ppp/p1n1pn2/8/3q4/N4B2/PP3PPP/R1BQ1RK1 w kq -|f3c6 b7c6 d1d4
845|m|d8d4|r3kb1r/ppp1pp1p/2n2p2/8/3q4/5B2/PPP2PPP/R1BQK2R w KQkq -|f3c6 b7c6 d1d4
845|p|a8c8|2r2rk1/p2nbppp/2p1q3/3pPb2/5B2/1PNB4/P1Q2PPP/3RR1K1 w - -|d3f5 e6f5 c2f5
846|M7|a3a4|r5k1/5p2/6pK/4Q2p/r2p3P/8/8/8 w - -|e5g7
846|Mas|b7b6|r1b1Rnk1/p1q2npp/1p6/8/3P4/8/P1P1QPPP/4R1K1 w - -|e8f8 g8f8 e2e8
846|e|d4e3|3rkb1r/p1p1q1pp/2p1p3/8/8/4Q3/PPP2PPP/RNB2K1R b k -|d8d1 f1e2 d1h1
847|Mks|d8d7|5r1k/p1pr3p/1p1b4/4p1Bq/2Q5/2P5/PPP5/1K4R1 w - -|g5f6 f8f6 g1g8
847|Mk|h7h6|r4rk1/ppq1bpp1/2p1pn1p/6N1/1P1PN3/2PQ4/P4PPP/R4RK1 w - -|e4f6 e7f6 d3h7
847|Pq1|e5e4|8/8/8/p2p1pK1/P3k2P/2P5/8/8 w - -|h4h5 f5f4 h5h6 f4f3 h6h7 f3f2 h7h8q
847|P|d7d8|3r4/7k/1PP3p1/p4p1p/Pp2p3/1n5P/5PPN/4K3 w - -|c6c7 d8c8 b6b7 c8c7 b7b8q
847|d|c1h6|r3r1k1/pp3p1p/2p3pB/4b3/4R3/2P4P/PP3PP1/R5K1 b - -|e5h2 g1h2 e8e4
847|i|c8d7|r6r/p2bk3/1p1qp1Qp/3p1p2/6pP/P1PBP3/3K1PP1/R6R w - -|g6g7 e7e8 g7h8
848|M6|g3e5|3Q4/8/p5pp/1p2q2k/3p4/P6P/1P4P1/7K w - -|g2g4
848|McE|g4g5|2r1nrk1/3bqp1p/p2p2p1/2nPp1P1/4P2P/5P2/1PPQB3/1NKR2NR b - -|c5b3
848|Pq1|c4c5|8/8/8/p1K5/k7/2P5/8/8 b - -|a4b3 c3c4 a5a4 c5b5 a4a3 c4c5 a3a2 c5c6 a2a1q
848|fP|g8g7|8/4P1k1/p4q2/4p3/P1B1Pp1p/5P2/6P1/4bK2 w - -|e7e8n g7g6 e8f6
849|MPr|h5c5|8/8/8/2R5/ppn5/8/K1k5/8 b - -|b4b3 a2a1 b3b2 a1a2 b2b1q
850|Ms|h7h8q|5R1Q/1pqkr3/p2p2Q1/2rPb3/P7/8/3B2PP/7K b - -|c5c1 d2c1 c7c1 f8f1 c1f1
850|evr3|b3b2|8/8/8/7r/8/8/1KR5/3k4 b - -|h5b5 b2c3 b5c5 c3d4 c5c2
850|fr|a4d7|r3k2r/pppQ1ppp/4p3/8/3nq3/P4P2/1P2N1PP/R3KB1R b KQkq -|e8d7 f3e4 d4c2 e1d2 c2a1
851|1|c3c4|8/8/p7/p1p4p/P1K1k1p1/1P4P1/5P1P/8 b - -|e4f3 c4c5 f3f2
851|MPC|b4b2|5k2/5p1p/4p1p1/8/P7/3qB3/1Rp2PPP/2R3K1 b - -|d3d1 c1d1 c2d1q
851|MhC|b7f7|2Qbk3/p4R2/4p3/3pB1pp/3P4/P2qP3/5PPP/1R4K1 b - -|d3b1 c8c1 b1c1
851|Pr3|c8c2|5k2/4r3/1P1Rp1Kp/5pp1/4p3/1P6/2r2P2/8 w - -|d6d8 e7e8 d8e8 f8e8 b6b7 e8d7 b7b8q
851|cfr|e7e4|8/5k2/7p/3p2p1/1p1QqP2/pBn1P1PP/P7/7K w - -|d4e4 c3e4 b3d5 f7f6 d5e4
851|d|g8f8|2r2k2/1rN2ppp/1PR1p3/4P3/5PP1/6KP/8/8 w - -|c7e6 f8e7 c6c8
851|q1|h4h5|8/5k1K/2p3p1/2P1p2P/2P1P3/8/8/8 b - -|g6h5 h7h6 h5h4 h6g5 h4h3
852|ML|d7d8|1r1r3k/7p/4p3/pp2Np2/3n4/6R1/PPPK2P1/7R w - -|e5f7
852|MW|f6g7|6r1/5pk1/1Q6/1p2p2p/1b4p1/3PBqP1/5P1P/1KR5 w - -|b6h6
852|Mr7|e3e7|5r1k/2p1R2p/1p1p4/p2P4/P1P3QP/6P1/5r2/6K1 b - -|f2f1 g1h2 f8f2 h2h3 f1h1
852|M|b4a5|r5k1/5pp1/7p/Pp3q2/8/PQ6/1Pr2PPP/3RR1K1 b - -|f5f2 g1h1 f2g2
852|Pq1|g4h5|8/p7/7p/1k5K/8/6P1/7P/8 b - -|a7a5 g3g4 a5a4 h5h6 a4a3 g4g5 a3a2 g5g6 a2a1q
853|D1|b4c5|8/8/3k2p1/2P1p1P1/2p1P3/2P1P3/5K2/8 b - -|d6c5 f2e1 c5b5 e1d2 b5a4 d2c2 a4a3
853|MC|e8d8|r1bk3r/ppppn2p/8/4P2Q/2q1PR2/2P5/P1P3P1/5R1K w - -|f4f8 h8f8 f1f8
853|Mf|f1e1|7r/p2k1pp1/Q1pp4/7p/3P2nq/7P/PPP2PP1/R1B1R1K1 b - -|h4f2 g1h1 f2e1 a6f1 e1f1
853|P3|h8g8|2r3k1/6pp/p2P4/1pP5/1P6/6PK/P7/8 w - -|d6d7 c8d8 c5c6 g8f7 c6c7 d8d7 c7c8q
853|P|f5f4|5R2/P7/8/8/4ppp1/6k1/r5P1/5K2 w - -|a7a8q a2a8 f8a8
853|d4|g6h6|8/8/1kP4K/1P5P/2P2p2/4b2B/4P3/8 b - -|f4f3 h6g6 f3e2
853|zD3|d5d6|8/8/2Rrk3/p4p2/1p3P2/1P2K3/P7/8 w - -|c6d6 e6d6 e3d4
854|2f|d6b6|2k5/pp3p2/1R2p3/2p1P3/1n2b3/Q7/PPP2PP1/K7 b - -|b4c2 a1b1 c2a3
854|e|c3d4|r5k1/p2bpp1p/3p3Q/6PR/2pqP3/5P2/P1P5/1K6 w - -|h6h7 g8f8 h7h8 d4h8 h5h8 f8g7 h8a8
854|m|d8d4|r3k2r/ppp1bpp1/2n1p3/7p/3qB3/PP4P1/2P1PP1P/R1BQ1RK1 w kq -|e4c6 b7c6 d1d4
855|Ma|d7h7|5rrk/pp5q/2np1Pp1/4p3/4P3/1NP4R/PP3P2/2KR4 w - -|h3h7 h8h7 d1h1
855|MksC|d8d3|6k1/4bppp/p1N1p1n1/1p2P3/4qP2/2QrB1P1/PP5P/2R3K1 w - -|c6e7 g6e7 c3c8 e7c8 c1c8 d3d8 c8d8
855|M|c6d4|r1b1k1nr/1ppp1pp1/1p5p/8/2BnP2q/5Q2/PPP2PPP/RN2K2R w KQkq -|f3f7 e8d8 f7f8
855|ea3|c2c3|6r1/p2k3p/2pp4/8/8/1PP5/P2P3P/R2KR1r1 b - -|g1e1 d1e1 g8g1 e1f2 g1a1
855|f5|d4b5|8/8/6pp/1npk4/p5P1/P1PK2N1/8/8 w - -|c3c4 d5c6 c4b5
855|f|d6f8|5b2/5p1k/6pp/p2q4/3P2N1/3Q2P1/5P1P/6K1 w - -|g4f6 h7g7 f6d5
855|g|c5d4|r5k1/p2r2pp/4pp2/Bp6/1P1b1P2/7P/P3NnPK/R4R2 w - -|e2d4 d7d4 f1f2
855|i3|f3g4|8/p6R/kp2p3/4P3/5PK1/r7/3r3P/4R3 b - -|d2g2 g4h4 g2h2
856|M2O|e8e4|r1bk4/ppp2pp1/7p/8/2n1r3/8/PPPB1PPP/R2R2K1 w - -|d2g5 d8e8 d1d8
856|M6|f6e5|8/8/1Q6/3Pk2p/2q2p2/K1P1p3/1P6/8 w - -|b6e6
856|Mas|c3a3|7k/6p1/p3pp1p/1p1q4/8/Q5R1/PP3PPP/3r1BK1 b - -|d1f1 g1f1 d5d1
856|MsC|f8d8|3r2k1/1Q3ppp/p3p3/P1p5/2P5/1Pq5/6PP/5R1K w - -|b7f7 g8h8 f7f8 d8f8 f1f8
856|Mv|e2g4|rn2k1nr/ppp3pp/5q2/2bp4/4p1Q1/2N3P1/PPPP1P1P/R1B1KBNR b KQkq -|f6f2 e1d1 f2f1
856|g|c2e2|6k1/p3qp1p/1p3bb1/1Pp3p1/2Pp2P1/P2P1N1P/4QPK1/6N1 b - -|e7e2 g1e2 g6d3
857|M2|g8h8|rn1qr2k/pp3pp1/2p5/3p4/3P3N/2N1P1P1/PP3nP1/R3K2R w KQ -|h4g6 h8g8 h1h8
857|Ma|e8f8|1bR2rk1/pp3p1p/5B2/8/3P4/8/1q3PPP/2R3K1 w - -|c8f8 g8f8 c1c8
857|M|g1f1|8/1p3pk1/p5pp/8/8/1P1Q2b1/P4P1q/3R1K2 b - -|h2f2
857|Pq3|b4a4|8/8/1p6/p5R1/r1k4P/8/5P2/6K1 w - -|g5g4 c4b3 g4a4 b3a4 h4h5 b6b5 h5h6 b5b4 h6h7 b4b3 h7h8q
857|c|b5b4|3q3k/6pp/3pBrn1/3Pp3/1p2PpQ1/3P4/5PPP/2R3K1 w - -|c1c8 d8c8 e6c8
857|f|d8d5|8/5ppk/p5p1/3R2Pn/B2n4/7P/5PK1/8 b - -|h5f4 g2f1 f4d5
857|m|d6d4|r3kb1r/ppp1pppp/2n2n2/8/3q4/2N2B2/PPP2PPP/R1BQ1RK1 w kq -|f3c6 b7c6 d1d4
857|p|c3c2|6k1/5p2/p4p1p/4p3/1PN5/Pr3N1P/2r3P1/2K5 w - -|c1c2 b3f3 g2f3
857|x|c6a6|r5k1/3qbpp1/R3p3/3p4/Q2PnB1p/4P2P/PP3PP1/5NK1 b - -|d7a4 a6a4 a8a4
858|4|d4d3|7b/7k/7P/5KP1/5B2/2pp4/8/8 w - -|g5g6 h7g8 h6h7
858|Mrs|h7h5|r2q3k/6r1/3pB1p1/2pPn1bp/2p1P3/p6Q/PP5R/1K2N2R w - -|h3h5 g6h5 h2h5 g5h6 h5h6 g7h7 h6h7
858|cD|d6f4|7Q/pp1b1kp1/2n1p3/2pp4/3P1q2/P1P4R/1P4PP/5K2 w - -|h3f3 f4f3 g2f3
858|e|d1d3|3r2k1/r4ppp/3p4/4q2P/1Q6/3RP3/1PP2PP1/2K4R b - -|a7a1 c1d2 a1h1
858||b5c4|1r4k1/5pp1/p6p/2Q1R3/2p5/2q4P/P2r1PP1/4R1K1 w - -|e5e8 b8e8 e1e8 g8h7 c5f5 g7g6 f5f7
859|1|c3b4|8/p7/PpK5/8/1k6/8/8/8 w - -|c6b7 b4c5 b7a7 c5c6 a7b8 b6b5 a6a7
859|4|g2f2|4b3/8/1p6/p4KP1/2B5/P7/5k2/8 w - -|g5g6 e8g6 f5g6
860|1|g4h4|8/5p2/8/8/p1k4K/P4P1P/6P1/8 b - -|c4b3 h4g5 b3a3
860|5|b6c6|8/5p2/2kNn1pp/8/8/3K2P1/5P1P/8 w - -|d6f7 c6d5 f7h6
860|M6|g6h5|8/8/5p2/6pk/8/3Q3P/5qPK/8 w - -|d3h7
860|MC|h4d8|3q2k1/5ppp/1r1p4/4p3/2QnP1P1/P6P/1P6/1K3R2 w - -|c4f7 g8h8 f7f8 d8f8 f1f8
860|MxC|g5e5|4r2k/6pp/p7/3QR3/3P1p2/2P5/PP3PPP/3qN1K1 b - -|d1e1 e5e1 e8e1
860|M|f8a8|r5k1/2p1qp1p/1rb3p1/4p1N1/4P3/1P5Q/PK1P3P/3R2R1 w - -|h3h7 g8f8 h7h8
860|Pq6|e6e2|8/8/6K1/1p6/8/2q5/1k2Q1P1/8 b - -|c3c2 e2c2 b2c2 g6f7 b5b4 g2g4 b4b3 g4g5 b3b2 g5g6 b2b1q
860|h5|h3f2|8/8/2Pk1p2/1P3K2/6p1/8/5n1p/7N w - -|h1f2 h2h1r f2h1 g4g3 h1g3
860|v3|f4e4|8/1R4pp/8/4p3/4k3/4r3/5K1P/8 w - -|b7b4 e4f5 f2e3
861|4|b6a5|8/8/8/BPp2k1p/2P5/3pb1P1/6K1/8 b - -|d3d2 a5d2 e3d2
861|M2O|d7d6|rnb1k1nr/ppp2pp1/1b1p3p/8/8/5N2/PPP1BPPP/RNB1R1K1 w kq -|e2b5 e8d8 e1e8
861|M4|e4b7|k7/1bK4p/P3p1p1/5p2/3B1P2/6P1/7P/8 w - -|a6b7
861|Mks|b2e5|r3brk1/1pp2pp1/pn2p2p/4q3/4N3/P2Q4/2B2PPP/R4RK1 w - -|e4f6 g7f6 d3h7
861|Mk|d7b5|r2q1rk1/1p2bpp1/pn2pn1p/1b6/3PN3/3Q1N2/PPB2PPP/R1B2RK1 w - -|e4f6 g7f6 d3h7
861|M|d3d2|5rk1/Q6p/8/4p2N/6PK/1P6/P2q4/8 w - -|a7g7
862|2f|g7f6|8/1b3p1p/p2r1k2/6p1/4P3/P1PpRPP1/7P/4K3 w - -|e4e5 f6e7 e5d6
862|3|a4f4|8/8/8/6k1/5R2/P3KP2/r7/8 b - -|a2a3 e3e4 a3a4
862|MxC|d4d7|r2r2k1/1p1R1ppp/2p1p3/7q/2P1B3/1N4Q1/P4PPP/3R2K1 b - -|h5d1 d7d1 d8d1
862|M|c1d2|2k4r/ppp1qpp1/5n2/8/Q2R1Bbp/2P3P1/PP1K1PBP/4r2R b - -|e7e2
862|eadr3|d4e3|2k5/2P5/8/8/8/4Kp1r/2R5/8 b - -|f3f2 e3f2 h3h2 f2e3 h2c2
862|eh|b5b4|r4k1b/1p6/6P1/2p1pP2/1p1n2P1/3P4/1P3P2/1K5R w - -|h1h8 f8g7 h8a8
862|e|g2g3|r1bqk1nr/pp3ppp/3p4/3Np3/3bP3/3N2P1/PPPBK2P/R2Q1B1R b kq -|c8g4 e2e1 g4d1
862|r|e6f5|2r4k/2r2Rp1/7p/5Q2/8/6PP/1b6/7K b - -|c7c1 h1g2 c8c2 f5c2 c1c2
863|Mv|d1f3|8/2R4p/2p3pk/1p6/1P3PP1/5b1P/r7/4K3 w - -|g4g5 h6h5 c7h7
863|d|c1f4|1k1r1b1r/ppp2ppp/8/q3nQ2/5B2/2N4P/PPP2PP1/R4RK1 b - -|e5f3 g2f3 a5f5
863|f|f8c8|2r5/bq1b4/3p2k1/p2Np1pp/4Pp2/1PQ2P1P/P3B1P1/2R1K3 w - -|d5e7 g6f6 e7c8
863|i|g5f4|r1b3k1/ppp2ppp/8/3pr3/PP3B2/2nPN3/3N2PP/R4RK1 b - -|c3e2 g1f2 e2f4
863|mh|b7e4|3r2k1/5p2/p3p1pp/1p2b3/1P2b3/P7/3R1PPP/1B4K1 w - -|d2d8 g8g7 b1e4
863|z1|e3d2|8/8/1p6/p1p1k3/P1P3p1/1P1P2P1/3K4/8 b - -|e5d4 d2c2 d4e3
864|M3|g3f4|6k1/5p2/7p/p1p3r1/5K2/PPR2P1P/3r1P2/R7 b - -|d2d4 f4e3 g5e5
864|M5|d4e5|8/1p2k2p/p3p3/n1P1Kpp1/8/1P3PPP/2NNP3/8 b - -|a5c6
864|M6|f4g5|8/pp3p2/2p2kp1/P4pq1/1P1P4/2P2P1p/2K1Q2P/8 w - -|e2e5
864|M|h7h6|r2qrbk1/1b1n1pp1/1pp1pn1p/p1Pp2N1/1P1P4/P2BP3/1BQ2PPP/RN3RK1 w - -|d3h7 f6h7 c2h7
864|f|e4h7|4rk2/pp4pQ/2p1Pp2/8/2P5/Pq5P/1P2RPP1/6K1 b - -|b3d1 g1h2 d1e2 h7h8 f8e7 h8g7 e7e6
865|MB|f3d4|2r4r/3nk1p1/p2b1pP1/1p6/3Nb3/2P5/P2BBP2/2KR2R1 b - -|d6a3
865|P|e4f4|8/8/1p6/5Kp1/5RP1/6k1/8/8 b - -|g5f4 g4g5 f4f3 g5g6 f3f2 g6g7 f2f1q
865|eq7|b3c2|8/5pk1/8/7p/P4P2/7r/2Q1K3/8 b - -|h3h2 e2d3 h2c2 d3c2 h5h4 a4a5 h4h3 a5a6 h3h2
865|i|f8e7|r2q3r/pppbk2p/3b1p1Q/3p1P2/3Pp3/8/PPP4P/RNB2RK1 w - -|h6g7 e7e8 g7h8
865|m|d5d4|r3kb1r/pp3ppp/2n1p3/8/3q4/5B1P/PP3PP1/R1BQK2R w KQkq -|f3c6 b7c6 d1d4
865|v5|e6f4|8/8/2p5/1p1p2k1/pP1P1n1p/3PK2P/P7/6N1 w - -|g1f3 g5f5 f3h4 f5g5 h4f3
866|M2|f1f2|6k1/p1p3p1/1p1p3q/7b/1P2PR2/P2P2Q1/2P2R2/7K b - -|h5f3 h1g1 h6h1
866|MsC|h1e1|1Q6/5k2/p1Pp1p2/2rP4/8/4R1P1/PPPq4/1K2R3 b - -|d2c2 b1a1 c2c1 e1c1 c5c1
866|P1|b2a2|8/8/8/6p1/p4P2/6P1/k3K3/8 w - -|f4g5 a4a3 g5g6 a2b1 g6g7 a3a2 g7g8q
866|f7|g8g7|8/1Q3prk/5p2/8/2p5/P6P/1Pr3PK/8 w - -|b7e4 g7g6 e4c2
866|h|c4e3|3r4/pp3pkp/6p1/3N4/4P3/1P2n1P1/P6P/3R1K2 w - -|d5e3 d8d1 e3d1
866|ie3|d6d5|8/r6p/4k3/2ppp1p1/p5P1/2P3K1/1P6/7R w - -|h1h6 e6d7 h6h7 d7c6 h7a7
866|i|g4g7|5k2/2r3r1/pQPp1b1q/Pp1Pp3/1P2Pp2/7P/2R3PK/2R5 w - -|b6b8 f8f7 b8c7
866|p4|c7b8|1k6/b5p1/K3pp1p/1P2P3/3P1P2/8/7P/8 w - -|b5b6 a7b6 a6b6
866|vr5|d4d3|6k1/5n2/p5KP/1p4P1/8/3p4/PP6/8 w - -|h6h7 g8h8 g6f7 h8h7 g5g6 h7h6 g6g7
867|3|c6c5|8/8/1p2R3/1rk4p/7P/6PK/8/8 w - -|e6e5 c5c4 e5b5 c4b5 g3g4
867|M2O|b1d2|r1b1r1k1/p1pnbppp/2p5/8/5P2/2B5/PPPN2PP/R3KB1R b KQ -|e7h4 e1d1 e8e1
867|MC|c7g3|2r4k/1p1n2pp/8/3p4/PQ1P2r1/2B3qb/1P2R1B1/4R1K1 w - -|e2e8 c8e8 e1e8 d7f8 e8f8
867|g|f6f4|4nrk1/pp3pp1/3p4/3Pp3/5qb1/4Q1R1/PPP3P1/6KR w - -|e3f4 e5f4 g3g4
868|q|g5h5|5k2/6r1/1p4Q1/1Pp2P1K/8/P7/6P1/8 b - -|g7g6 h5g6 c5c4 g6f6 c4c3 a3a4 c3c2
869|Pq1|g4f4|8/8/5p2/6p1/1PK1Pk2/8/8/8 w - -|b4b5 g5g4 b5b6 f4e4 b6b7 g4g3 b7b8q
869|f5|e1d3|8/8/ppk4p/2p2p2/P1K3pP/2PNP1P1/8/8 b - -|b6b5 a4b5 a6b5 c4b3 c5c4 b3c2 c4d3
869|kac3|g8f8|1Rr1rk2/2P2p1p/6p1/p7/8/6P1/5P1P/1R4K1 w - -|b8c8 e8c8 b1b8 f8e7 b8c8
869|m|d2d4|r1bqk2r/ppp2ppp/6n1/4n3/2PQ4/5NP1/PP2PPBP/RN3RK1 b kq -|e5f3 e2f3 d8d4
869|m|d8d4|r3k2r/pp3ppp/2n1p3/8/3q4/5B2/PP1Q2PP/R3K2R w KQkq -|f3c6 b7c6 d2d4
870|D|d8a5|rnb2rk1/pp3p2/2p2pB1/q3b2Q/2P5/8/PP3PPP/R1B1K2R w KQ -|c1d2 a5d2 e1d2
870|Pqh|e2a2|8/7K/8/1p6/8/1k6/R5P1/8 b - -|b3a2 g2g4 b5b4 g4g5 b4b3 g5g6 b3b2 h7h6 b2b1q
870|id|f6g5|8/4qppk/1p6/p1p2Pb1/3p4/P2Q1P1P/1PP5/5K2 w - -|f5f6 h7h6 f6e7
870|p|h3d7|8/3Bkpp1/1pR4p/p1b1p2P/P2pP3/1P4P1/5P2/5K2 b - -|e7d7 c6c5 b6c5
870|zD1|h6g5|8/8/3p4/1p1Pp1k1/1P2P1Pp/8/7K/8 w - -|h2h3 g5f4 h3h4 f4e4 g4g5
871|D1|g3g4|8/8/7p/1p2pk1P/1P4P1/5K2/8/8 b - -|f5g5 f3e4 g5g4 e4e5 g4h5
871|Ma|b5c5|3qr2k/5ppp/8/2Q5/8/8/PPP2PPP/RN2rRK1 b - -|e1f1 g1f1 d8d1
871|Mk|d7e5|r1bq1rk1/p3bpp1/2p1pn1p/1p2n3/3PN3/2PQ4/PPB2PPP/R1B2RK1 w - -|e4f6 g7f6 d3h7
871|M|g8h7|5r2/pp4pk/4Q2p/2bp4/5q2/8/PPP2P1P/6RK w - -|e6g6 h7h8 g6g7
871|g|f1e2|rn2kb1r/pp2ppp1/2p5/3b4/3P3B/2P2N1P/P1P1BPP1/R3K2R b KQkq -|d5f3 e2f3 h8h4
871|m|d1d5|r1bqk1nr/p1p2pp1/5b1p/2PQ4/8/2N1B3/PP3PPP/R3KB1R b KQkq -|f6c3 b2c3 d8d5
872|MsC|e8e6|r5k1/p4ppp/2ppr2q/4b3/4P3/5QP1/PPP1N2P/1R3RK1 w - -|f3f7 g8h8 f7f8 a8f8 f1f8
872|MxC|f8b8|1r4k1/5ppp/2p1qb2/3p4/P2Pp3/1rP3Q1/5PPP/1R3RK1 w - -|g3b8 b3b8 b1b8 f6d8 b8d8 e6e8 d8e8
872|M|g8g7|r4r2/p2q1pk1/4p1np/4P2Q/2pp4/7R/PPP2PPP/6K1 w - -|h5h6 g7g8 h6h7
872|e|e5e4|rnb1k2r/pp2n1pp/2p1p3/5p2/4q3/2PQB3/P1P2PPP/2KR2NR w kq -|d3d8 e8f7 d8h8
873|1|f3g4|8/8/7p/8/2k3KP/p7/P7/8 b - -|c4c3 g4h5 c3b2 h5h6 b2a2
873|6|a5b4|8/6pk/7p/8/1Qp2P2/2P3KP/1q4P1/8 b - -|b2b4 c3b4 c4c3 g3f3 c3c2
873|Mds|h5g4|rbb2rk1/ppq2pp1/4p2p/8/2BPNnQ1/1P2B3/P4PPP/R4RK1 b - -|f4e2 c4e2 c7h2
873|Mr|c6f3|5k2/3R4/1p2p1p1/p1p1P2p/P1p2P1P/2B1bqPK/1P6/3R4 w - -|d7d8 f8g7 d1d7 g7h6 d8h8
873|M|b2f6|7r/pp1k1p2/2p2B1r/3p4/5Pp1/1P4P1/P1P2P2/3RR1K1 b - -|h6h1 g1g2 h8h2
873|P3|h5h4|8/8/3R4/3P2p1/5k1p/5r2/2K5/8 w - -|d6f6 f4g4 f6f3 g4f3 d5d6 g5g4 d6d7 g4g3 d7d8q
873|ga|g2h2|1k5r/2p2p2/pn3qp1/2PPp1p1/4P3/3B4/5P1Q/R1B1R1K1 b - -|h8h2 g1h2 f6f2
873|gd|c6e5|r4rk1/ppp2ppp/5q2/4n3/6b1/5N2/PPP1BPPP/R2Q1RK1 w - -|f3e5 f6e5 e2g4
873|if|f6f4|4r1k1/2p5/8/1p6/3n1R2/3P4/6PP/5RK1 b - -|d4e2 g1f2 e2f4
873|k|f3e4|4qr1k/R2rb1pp/3p4/4p1P1/4P2P/2P1B3/1PK1Q3/7R b - -|d7a7 e3a7 e8a4
873|m|d1d5|r2qk2r/p4ppp/2n2b2/2pQ4/8/2N1PN2/PP3PPP/2R1K2R b Kkq -|f6c3 c1c3 d8d5
873|qh5|c3e4|8/8/3k1nP1/1p2p3/4N2p/1K2P3/6P1/8 b - -|f6e4 g6g7 e4f6 g7g8q f6g8
874|M3|h4h5|r4r2/8/p3kp2/1pp1p2K/4P3/1PPP1RP1/1P6/5R2 b - -|f8h8 h5g4 a8g8
874|ME|b3d1|r1b1kbnr/1pq2ppp/8/4p3/pnPpP3/P4N2/1P1BNPPP/R2QKB1R b KQkq -|b4d3
874|M|b8b1|6k1/p1p1rppp/3p1b1q/2PQ4/4PPB1/P4KP1/3R4/1r6 w - -|d5a8 b1b8 a8b8 e7e8 b8e8
874|g|f3e5|2r2rk1/3qppbp/p4np1/1p2N3/8/P1NQB2P/5PP1/1R3RK1 b - -|d7d3 e5d3 c8c3
875|M|b6d5|1Q1bk2r/2r3p1/3p1p2/3N3p/4P3/5P2/PP1q1BPP/R5K1 b k -|c7c1 a1c1 d2c1 f2e1 c1e1
875|P1|e5f5|8/7p/5p1K/5k1P/8/8/8/8 w - -|h6h7 f5g5 h5h6 f6f5 h7g7 f5f4 h6h7 f4f3 h7h8q
875|Pq1|g5g4|8/8/8/1p2K2p/p1pP2k1/P1P5/1P6/8 w - -|d4d5 h5h4 d5d6 h4h3 d6d7 h3h2 d7d8q
876|D|d6d7|5r2/3Q2kp/6p1/p4p2/1pP2P2/1Pb1q3/P2R2PP/5R1K b - -|f8f7 d7f7 g7f7
876|Mh|e2f1q|1r4k1/p4ppp/5n2/8/1P1q4/P5QP/6PK/2rB1q2 w - -|g3b8 c1c8 b8c8 d4d8 c8d8 f6e8 d8e8
876|M|f7f5|8/6pk/p5pn/5p2/7P/6Q1/P5RK/3q4 w - -|g3g6 h7h8 g6g7
876|M|h7g6|4rrk1/p7/1p3ppP/2qp1Q2/8/5B2/5PPK/5R2 w - -|f5g6 g8h8 g6g7
876|i|b2b3|1r4k1/p2n1pp1/3p3p/4q3/2P5/1P2P1P1/P2Q1P2/2KR3R b - -|e5a1 c1c2 a1a2
876|zr3|b4e4|8/8/4p3/4Pk2/4R3/5K2/2r5/8 b - -|c2c3 e4e3 c3e3 f3e3 f5e5
877|MxC|b5e5|4q1k1/5ppp/2Q5/p3rn2/1P1p4/8/P1P2PPP/4R1K1 w - -|c6e8 e5e8 e1e8
877|M|d5e4|2k3rr/p4p2/Nqp1p3/8/4p3/3Q2Pp/PPP2P1P/3R2K1 w - -|d3d7
877|P|a1a7|1r6/R4p1k/5B1p/3pPp1P/2p2P2/1p4PK/8/8 b - -|b3b2 e5e6 b2b1q a7f7 h7g8 f7g7 g8f8
877|d|d1d5|rn1qk2r/2p2ppp/p2b4/1p1Q4/8/4BN2/PPP2PPP/R4RK1 b kq -|d6h2 g1h2 d8d5
877|e|h2h3|1r4k1/2p2p2/4p1n1/3pP1Q1/3R4/2P2b1P/2P2P2/6K1 b - -|b8b1 g1h2 b1h1 h2g3 h1g1 g3f3 g1g5
877|gd|f6d5|r4rk1/ppq2ppp/2p1p1b1/3nP3/Pb1P4/2N3P1/1P1B1PBP/R2Q1RK1 w - -|c3d5 c6d5 d2b4
877|i|b3f3|8/1p2r1kp/p1p1Ppp1/8/8/5Q1P/PP3PPq/4RK2 b - -|h2h1 f1e2 e7e6
877|p5|d5d4|n4k2/P4p2/P1K1p1p1/4P2p/3p1P2/7P/8/8 w - -|c6b7 d4d3 b7a8
877|q4|h4h3|8/8/1p2p3/1Pb1K3/2P3P1/7k/8/8 w - -|g4g5 h3g4 g5g6
877|z|g4f3|8/8/4bk2/2p1pN2/1p2Pp1P/1P1P1K2/2P5/8 b - -|e6f5 e4f5 f6f5
878|M4|d5f7|7k/p3PBpp/3B1p2/8/b4P2/4b1P1/7P/7K b - -|a4c6 f7d5 c6d5
878|M7|g2g7|6r1/5Qrk/4p3/3p4/P7/1P6/8/7K w - -|f7h5
878|MB|b3c3|2kr1b1r/pp3p1B/2q3p1/3ppbN1/3P4/2Q3P1/PP1N1PP1/2KR3R b - -|c6c3 b2c3 f8a3
878|M|h1g1|r2k3r/ppp3pp/2q5/2b2p2/3p2Nn/3B3P/PPP2P1P/RNBQR1K1 b - -|c6g2
878|Pq1|e4f3|8/8/8/p7/P1Pp2p1/5kP1/3K4/8 w - -|c4c5 f3g3 c5c6 g3f2 c6c7 g4g3 c7c8q
878|f5|e7d6|8/8/2pk1np1/1p6/3KP2P/5N2/6P1/8 w - -|e4e5 d6d7 e5f6
879|fr|e4e3|r7/7k/2p3b1/4B1qp/1pP5/1P2p3/1Q1R2P1/2K5 w - -|d2d7 g6f7 d7f7 h7g8 f7g7 g5g7 e5g7
879|f|a8e8|4r1k1/1pq4p/2p2np1/p4pN1/2PP4/P3Q2P/1P4P1/4R1K1 w - -|e3e8 f6e8 e1e8 g8g7 g5e6 g7h6 e6c7
879|h|f3d4|r3kb1r/p2b1ppp/2n1p3/1BPpP3/1P1N1P2/q7/P2B2PP/R2QK2R b KQkq -|c6d4 b5d7 e8d7
880|1|b3b2|8/8/8/4Pk2/3p1P2/8/1p1K4/8 w - -|d2c2 d4d3 c2b2 d3d2 b2c2 d2d1r c2d1
880|1|g3g4|8/8/2k2ppp/p1P5/P2K2P1/7P/8/8 b - -|f6f5 g4f5 g6f5
880|Mas|c2f2|7k/5pp1/5n1p/8/R1P5/7P/1r3rP1/RB4K1 w - -|a4a8 f6g8 a8g8 h8g8 a1a8 b2b8 a8b8
880|f|c2a1|r1b1k2r/p1p2ppp/2p1p3/7q/Q4P2/2N1B1PP/PP3K2/n6R w kq -|a4c6 c8d7 c6a8
880|z1|f6e6|8/8/4k3/p1p1P3/P2p1K2/3P4/8/8 w - -|f4e4 e6f7 e4d5
881|MesO|d1d4|7r/b2k3q/ppp5/2PbPp2/1P1R1B1r/P5NP/5QPK/7R b - -|h4h3 g2h3 h7h3 h2g1 h3h1 g3h1 h8h1
881|c|d5f4|r5k1/ppp4p/3pb1p1/4n1q1/2PQ1N2/4P3/PP4PP/R4BK1 b - -|e5f3 g1h1 f3d4
881|f|e5d3|r1bqr1k1/5p2/1p5Q/p1b5/3pN3/P2n3P/1PP2PP1/R4RK1 w - -|e4f6 d8f6 h6f6
881|f|g6h5|r4rk1/pppq1p2/3p4/4p1pp/2P1P1N1/2Pn4/P4P2/R1BQ1K2 w - -|g4f6 g8g7 f6d7
881|p|c1f4|r4rk1/p2b2pp/2pb3q/n4p2/B3pB2/2NP2QP/PPP2PP1/RN3RK1 b - -|d6f4 g3f4 h6f4
881|v|f6f5|4k1nr/p2r2p1/2QPp2p/5p2/1q6/1P6/P2N1B2/3RK3 w k -|c6c8 e8f7 c8d7
881|z1|d4d3|8/8/3k2p1/1p3p1p/1P3P1P/3K2P1/8/8 b - -|d6d5 d3e3 d5c4
882|Mfs|a8c8|2r3k1/p3rpp1/Q6p/7q/4B1b1/1P4P1/P3PP1P/3R2K1 w - -|a6c8 g4c8 d1d8 e7e8 d8e8
882|MxC|c7e7|3Rr1k1/p3rppp/p1p5/8/5n2/2N2P2/PPP4P/4R1K1 w - -|d8e8 e7e8 e1e8
882|M|f3g3|6k1/5p1p/p3p3/1p2P1PP/4b1P1/6r1/PP6/K1R5 w - -|c1c8 g8g7 h5h6 g7g6 c8g8
882|Pq1|f5e5|8/6p1/pK3p2/4k3/1P6/8/8/8 w - -|b6a6 e5e4 b4b5 f6f5 b5b6 f5f4 b6b7 f4f3 b7b8q
882|c|e6d5|3r2k1/5pp1/p2P3p/3b4/2p1N2P/1P4R1/P1P5/1K6 w - -|e4f6 g8h8 f6d5
882|e4|f6e5|1b6/p7/P7/4kp1p/8/4B1P1/6K1/8 w - -|e3f4 e5d4 f4b8
882|fr4|c8b7|8/1b1k4/8/2PP4/1pK5/8/1P6/8 w - -|c5c6 b7c6 d5c6 d7c6 c4b4
882|fr|c3d5|6r1/5pr1/p2P4/3NN3/1p2P2k/7b/PP2BR1K/8 b - -|g7g2 f2g2 g8g2 h2h1 g2e2
883|MR|g8g4|3q3k/1nR4p/p2p1N2/1p2p2N/4P1rP/4b3/PPP3P1/R6K w - -|c7h7
884|MB|f2e3|r5k1/2pq1ppp/p2b1n2/1p1p4/1P1P4/P1RbP1PP/3N2B1/B2QK2R b K -|d6g3
884|Mr|c3c4|5r2/p3R3/1k6/1B5p/P1PP3P/6P1/5r2/6K1 b - -|f2f1 g1h2 f8f2 h2h3 f1h1
884|gd|c3e4|r2q1r2/3p1ppk/ppnQpn2/6B1/2P1N3/5P2/PP3P1P/R4RK1 b - -|f6e4 f3e4 d8g5
884|i|b7a6|8/8/b5r1/3k1pP1/1ppPpP1r/4K1RP/1P6/R7 w - -|a1a5 d5e6 a5a6
884|zD1|b2b3|8/8/8/8/Kpk5/1P6/8/8 b - -|c4c3 a4b5 c3b3
885|1|a7a5|8/8/6pp/pk1K4/5PP1/8/5P2/8 w - -|f4f5 g6f5 g4f5 a5a4 f5f6 a4a3 f6f7
885|1|f6g5|8/8/8/6K1/8/5kPp/7P/8 b - -|f3g2 g5f4 g2h2 f4f3 h2g1 g3g4 h3h2
885|MH|c8b6|5r2/2R5/1n1pk3/3Np2p/p1P1P1b1/3P2P1/3K4/8 w - -|c7e7
885|MfC|b6f2|r1b1r1k1/p4ppp/5b2/3Q4/4p3/1BP5/PP3qPP/RN2R2K w - -|d5f7 g8h8 f7e8
886|D6|f8f5|8/8/8/1p1k1Q2/1Pq4P/3p1PP1/6K1/8 b - -|d5d4 f5f6 d4e3
886|M7|e6h3|2r2r1k/5p2/5R2/7p/8/P6q/1PP5/1K4R1 w - -|f6h6
886|MA|h6g5|5rk1/5pp1/p2p4/1p1Np1p1/4P3/1P2KPP1/2r5/3R4 w - -|d5e7 g8h7 d1h1 c2h2 h1h2
886|MC|c4b6|2r4k/6pp/bn6/3RP3/q5P1/P4P1P/1P2P1B1/1KR5 w - -|c1c8 b6c8 d5d8 a4e8 d8e8
886|Mi|e6d4|r1bqkb1r/pppp1pp1/8/4P1p1/2Bn4/8/PPP3PP/RNB2RK1 w kq -|c4f7 e8e7 c1g5
886|MsC|d2d7|2r4k/1p1Q1p1p/p4P2/8/2r1q2P/4P3/PPP5/1K4RR b - -|e4c2 b1a1 c2c1 g1c1 c4c1 h1c1 c8c1
886|Pq1|c4c3|8/8/8/p5Kp/P7/2k3P1/8/8 w - -|g5h5 c3b4 g3g4 b4a4 g4g5 a4b3 g5g6 a5a4 g6g7 b3b2 g7g8q
886|afs|g1g2|q7/p4pk1/P5np/5Q2/2pP4/2P5/2P3RP/7K b - -|a8g2 h1g2 g6h4 g2f2 h4f5
886|cD7|c2e4|3r4/7p/8/5P2/2k1QK2/2p4P/P6P/8 b - -|d8d4 f4f3 d4e4 f3e4 c3c2
886|ea3|e4d4|8/p2r4/2p4p/2Pk1pp1/1P1r4/P2R1K1P/6P1/2R5 w - -|d3d4 d5d4 c1d1 d4c4 d1d7
886|f|c8h3|r4k1r/ppp3pp/2np2q1/2b1p3/4P3/1B5b/PPPN1PPP/R1BQ1RK1 w - -|d1f3 f8e7 f3h3
886|h|c3d2|6k1/5pp1/4p2p/pP2P3/P4P2/4P3/3Qq1PP/2R3K1 b - -|e2d2 c1c8 g8h7
887|MC|b7b3|6k1/5p1p/8/5r2/3p4/1R1Pb1B1/PP2r1PP/4R2K b - -|e2e1 g3e1 f5f1
887|Mx|e7g7|7k/p5qp/3rpR1Q/2p1p3/2P2p2/1P5P/P5P1/6K1 w - -|f6f8 g7f8 h6f8
887|M|g1h2|5bk1/5p2/4pp1p/8/2P1P3/p6P/P1R2PBK/3r4 b - -|f8d6 e4e5 d6e5 f2f4 e5f4
887|P1|a5b4|8/8/8/8/1K2p1k1/8/2P2P2/8 b - -|g4f3 c2c4 f3f2 c4c5 e4e3 c5c6 e3e2 b4b5 e2e1q
887|P1|f4e5|8/1p3p2/1K4p1/2P1k3/8/8/8/8 w - -|b6b7 f7f5 c5c6 f5f4 c6c7 f4f3 c7c8q
887|P6|g5f4|8/8/8/p7/p4K2/2Q5/2p3P1/1k6 b - -|c2c1q c3c1 b1c1 g2g4 a4a3 g4g5 a3a2
887|Pq1|f4e5|8/8/8/pk2K3/3P4/8/8/8 b - -|a5a4 d4d5 a4a3 d5d6 a3a2 e5e6 a2a1q
887|g|d7d6|r5r1/4k3/p2p1p1p/2p1nPpB/4P3/1PBb3P/6P1/R2R2K1 w - -|c3e5 d6e5 d1d3
887|h|h8h7|4nr2/6pk/3p2Np/p1pP4/K1P1R3/P6r/1P6/8 w - -|g6f8 h7g8 e4e8
887|m|b7d5|rn1q1rk1/p3ppbp/1p1p1np1/3b4/4N3/1Q2B3/PP1NPPPP/R3KB1R w KQ -|e4f6 g7f6 b3d5
887|z1|f6g5|8/8/1p1p2k1/1P1P2pp/5K1P/5P2/8/8 w - -|h4g5 h5h4 f4g4 h4h3 g4h3
888|2f3|g6g5|8/5p2/5r1k/6pp/7P/6R1/6PK/8 w - -|h4g5 h6g7 g5f6
888|5|c5a6|3K4/6p1/n1P1k1p1/8/7P/P7/8/8 w - -|c6c7 a6c7 d8c7
888|Mr|d1e1|6k1/1R3p2/p5P1/3P4/P1p3Q1/2q3b1/8/4R1K1 b - -|c3e1 g1g2 e1f2 g2h3 f2h2
888|P1|g3h4|8/8/7K/6pP/7k/8/8/8 w - -|h6g6 g5g4 h5h6 g4g3 h6h7 g3g2 h7h8q
888|f|b8d8|3r2k1/5p1p/B3bbp1/8/8/3QB2P/1q3PP1/3R2K1 w - -|d3d8 f6d8 d1d8 g8g7 e3d4 b2d4 d8d4
888|z1|a2b2|8/8/6p1/5p2/3K1P2/8/1k6/8 w - -|d4e5 b2c3 e5f6 c3d4 f6g6 d4e4 g6g5
889|3|e3e4|8/1p4k1/3R3p/1KP3p1/1P2r3/8/8/8 w - -|d6d7 g7f6 d7b7
889|Mh3|b2d2|8/4kp2/PR4p1/2p1P3/1p3PP1/1P6/K2R4/3r3r b - -|d1d2
889|MvdP|d2h6|k7/pp3p1p/3B2pQ/1qP5/3r4/3p4/P4PPP/4RK2 b - -|d3d2 f1g1 d2e1q
889|Mv|g3h4|8/6pk/7p/8/6NK/3r3P/1B3R2/8 b - -|g7g5 h4h5 d3h3
889|P|a5a1|6k1/7p/3P2p1/4P1P1/2r5/3K4/2p5/R7 b - -|c2c1q a1c1 c4c1
889|dr|e7e5|2r3k1/1pr3n1/3p3p/p1bPqp2/2B4P/PP4P1/4QPK1/2R4R w - -|e2e5 d6e5 d5d6 g8f8 d6c7
889|h5|a4a3|5k2/7p/4p3/8/6N1/p1n4P/3K1PP1/8 w - -|d2c3 a3a2 c3b2 a2a1r b2a1
889|z|a1a8|q7/1K6/2p5/2P5/5k2/8/8/8 w - -|b7a8 f4e4 a8b7 e4d5 b7b6 d5d4 b6c6
890|Ma|f3f7|r6k/pR3Q1N/8/2P5/8/8/P2q1PPP/4rRK1 b - -|e1f1 g1f1 d2d1
890|MxC|e3d5|6k1/pp4p1/3n1r1p/3N1p1Q/4r3/1Pq5/P1P1RPPP/4R1K1 b - -|c3e1 e2e1 e4e1
890|c|e2g4|r3n1k1/ppq4p/3p2pb/4p3/P1PpP1B1/B2P3P/2P2QP1/5RK1 b - -|h6e3 f2e3 d4e3
890|c|f3f4|r3kb1r/pp2qppp/8/2pPn3/3pBQ2/2P5/PP3PPP/R1B1K2R b KQkq -|e5d3 e1d1 d3f4
890|c|h1d1|6k1/p4ppp/2n5/2p1P3/3p4/3P2N1/rrP1QKPP/3R4 b - -|b2c2 e2c2 a2c2
890|er3|d7e8|4k3/7r/1R2P3/5p2/7p/7K/8/8 w - -|b6b8 e8e7 b8b7 e7d6 b7h7
890|er|g2f1|8/p5k1/1pB3rp/1PbP4/P7/5P2/R7/5K2 b - -|g6g1 f1e2 g1g2 e2d3 g2a2
890|f|d5f7|r7/1p3B1k/p4P2/P1p1n1Q1/3p3p/3P2b1/1PP5/1R4K1 b - -|e5f3 g1h1 f3g5
890|h|h2h4|8/5p2/P3p3/1k1p2P1/N2b3P/8/8/5K2 b - -|b5a4 a6a7 d4a7
890|p4|e7g5|8/5pp1/p1b3k1/1p2P1Bp/1P3K1P/P5P1/8/8 b - -|f7f6 e5f6 g7f6 g5f6 g6f6
891|P1|b4c4|8/4p3/p2pK3/5P2/2k5/8/8/8 w - -|e6e7 d6d5 f5f6 d5d4 f6f7 d4d3 f7f8q
891|d|d7f5|1r3rk1/2q1bppp/p1np1n2/2p1pb2/1pPPN3/1P2PNP1/PBQ2PBP/R2R2K1 w - -|e4f6 e7f6 c2f5
891|f|f2g3|2b1r1k1/p5qp/1p1R1p2/2p1p3/2P2n2/P1B2PQ1/1P4PP/3R2K1 b - -|f4e2 g1f2 e2g3
891|m|h7c7|6k1/2R5/2r1r3/3p2N1/3P4/P6P/2P2PP1/6K1 b - -|e6e1 g1h2 c6c7
891|vd|e7c5|r1b1r1k1/ppp3p1/7p/2B1bp1q/6n1/P1PBP2P/1P3PP1/RN1Q1RK1 b - -|e5h2 g1h1 g4f2 f1f2 h5d1
892|M6|b6c5|3Q4/8/2p1p3/1pk2q1p/p7/P1P5/1K6/8 w - -|d8d4
892|MP3|g4g2|8/8/8/3R4/8/5p1P/5kR1/7K b - -|f3g2 h1h2 g2g1q
892|Mf|g1f2|2k4r/1pP2pp1/p6r/P2P4/2P3p1/3Q2P1/5B1P/7K b - -|h6h2 h1g1 h2h1 g1g2 h8h2
892|Mr7|e8e2|6k1/1p3R2/p5p1/3P2q1/8/1P3RPp/P3r2P/6K1 w - -|f7f8 g8h7 f3f7 h7h6 f8h8
892|Pq6|a1d1|6Q1/8/1p6/7K/1k5P/8/8/3q4 w - -|g8g4 d1g4 h5g4 b6b5 h4h5 b4a3 h5h6 b5b4 h6h7 b4b3 h7h8q
892|P|c6e8|4B3/5k2/3P4/4K1P1/8/p7/8/8 b - -|f7e8 e5e6 a3a2 g5g6 a2a1q d6d7 e8d8
892|vfr|g2g3|2r3k1/1p3p1p/p5p1/5P2/P4Q1P/5NRq/8/6K1 b - -|c8c1 f4c1 h3g3 g1h1 g3f3
893|M|b6b4|8/7p/8/2p1k3/1R2PN2/1pN3P1/1P3r2/1K6 b - -|f2f1 c3d1 f1d1
893|P1|e6f6|8/8/1Pk2K2/2P2P1p/4p3/8/7P/8 b - -|e4e3 f6g5 e3e2 f5f6 e2e1q
893|Pq6|c4c6|8/8/1KQ3qk/7p/1P6/P7/8/8 b - -|g6c6 b6c6 h5h4 b4b5 h4h3 b5b6 h3h2 b6b7 h2h1q
893|m|a8a7|4kb1r/qp2pppp/2np1n2/8/2P5/Q4B2/PP3PPP/R4RK1 w k -|f3c6 b7c6 a3a7
894|M2O|g4f2|r1bk3r/ppp2ppp/2p5/8/1b2P3/2N5/PPPB1nPP/2KR1B1R w - -|d2g5 d8e8 d1d8
894|Mc|h5h8|1R5R/8/6k1/4p1n1/1P4p1/4P1P1/5rPK/8 b - -|g5f3 h2h1 f2f1
894|MsC|c6e6|r4rk1/6p1/p3Rq1p/1p6/P2PQ3/4P3/1P3PPP/R5K1 b - -|f6f2 g1h1 f2f1 a1f1 f8f1
894|MsC|e7g5|3r2k1/p4ppp/1q6/4P1b1/2Q5/P2n2P1/1P5P/R4R1K w - -|c4f7 g8h8 f7f8 d8f8 f1f8
894|MvdsB|e2f3|5rk1/1p2bpp1/2p1p1b1/2r1P1Pp/p4P1P/P1P2B2/1P1N4/2KRR3 b - -|c5c3 b2c3 e7a3
894|Mv|g2h2|8/R6p/2p3pk/8/5KPP/8/7r/5b2 w - -|g4g5 h6h5 a7h7
894|M|b3c4|6k1/1p3pp1/1r5p/3p4/2bP4/3B1P1P/1P3KP1/R7 w - -|a1a8
894|M|e8e7|2r3k1/4rp2/p2p2pQ/n1p2bN1/qp6/3P4/PPP1BPP1/1K6 w - -|h6h7 g8f8 h7h8
894|M|g1h2|3Q4/6rk/4R2p/3p3P/5pp1/2P5/5PPK/2q5 b - -|g4g3 f2g3 f4g3 h2h3 c1h1
894|P1|g5h5|8/8/8/7K/4p2P/8/4kP2/8 b - -|e2f2 h5g6 e4e3 g6f7 e3e2 h4h5 e2e1q
894|Ph|e3b3|8/8/8/1P4p1/1K4k1/1r6/8/8 w - -|b4b3 g4h3 b5b6 g5g4 b6b7 g4g3 b7b8q
894|cDs|c7f4|8/8/p3qb1k/1p1p4/3PpQ1n/1P6/PB6/2K4R b - -|f6g5 h1h4 h6g6 f4g5 g6g5
894|g|f4h4|r5k1/2q2p2/4pPp1/1p1p2Pr/p2P3R/P1P2RQP/1P6/1K6 b - -|c7g3 f3g3 h5h4
894|m|g5h5|r1b2rk1/ppp3b1/5n2/3Pp2q/2P1Np2/5Q2/PP3PPP/R1B1R1K1 w - -|e4f6 f8f6 f3h5
894|p|a4a7|2r1qbnr/Qpk3p1/4p2p/2ppP3/8/1PP5/P4PPP/RNB2RK1 b - -|c8a8 a7a8 e8a8
894|z3|e4e8|4R3/8/3k4/p1p2r1p/P1P4P/4K3/8/8 b - -|f5e5 e8e5 d6e5
895|MU|h6g7|2r1k2r/p2bppQp/5np1/3B4/8/1P3P2/q1P3PP/1NKR3R b k -|c8c2
895|Mh|c3e2|r4rk1/pp3pp1/2pp1n1p/4p3/2PnP3/3P1BPq/PP2NP1P/R2QK2R b KQ -|d4f3
895|Mks|d5f4|r1bq1rk1/ppp1bpp1/3p3p/8/3PNn2/3Q1N1P/PP3PP1/1BR2RK1 w - -|e4f6 g7f6 d3h7
895|c|a4b2|r2r2k1/1p1qbpp1/2p1p2p/4P2P/1P2NPQ1/8/1n1B2P1/3RK2R w K -|e4f6 g8h8 f6d7
895|g|d7d6|8/4p1kp/3q2p1/6P1/1p1b1Q2/1P1P1N2/6PK/8 w - -|f4d6 e7d6 f3d4
896|ML|g7h6|2rqr2k/1p2bp1p/p3pn1p/3pN1QP/3P4/2N5/PPP2P1P/R4RK1 w - -|e5f7
896|MW6|d6e5|5Q2/8/4p3/p2qk3/8/6PP/7K/8 w - -|f8f4
896|Mx|d7b7|Rr4k1/1r3ppb/7p/6nP/1R2p1P1/2B1P3/5PK1/8 w - -|a8b8 b7b8 b4b8
896|cD|e6e4|8/6bk/8/6pb/4Q3/1P3r2/2K5/4B3 b - -|h5g6 e4g6 h7g6
896|c|g2g3|r1bqk2r/1pp2p1n/3p4/2b2P1p/p1P1PppN/P1NP2P1/1P1Q3P/2KR1B1R b kq -|c5e3 d2e3 f4e3
896|d|c8f5|r4rk1/pp3pp1/1qn4p/2b1pb2/2PpN3/P2Q1N2/1P3PPP/R1B2RK1 w - -|e4f6 g7f6 d3f5
896|e6|e4d4|3Q4/1p6/8/P7/k2K4/8/8/7q b - -|h1d1 d4e3 d1d8
896|v|b2c3|2b4r/1p1k1pb1/1p2p3/q1p3pp/3n4/2P1P2P/P4PPB/R2QKBNR b KQ -|a5c3 d1d2 c3a1
897|4|g7h7|8/ppp4k/3p4/5p2/5Kb1/1P1B4/P1P5/8 w - -|d3f5 g4f5 f4f5 h7g7 f5e6 g7f8 e6d7
897|D|c7c8q|2Q5/4N1pk/4b2p/p7/8/2P5/6PK/8 b - -|e6c8 e7c8 a5a4
897|MR|g6h7|8/5p1k/p7/1p6/4N1RP/6N1/Pr4r1/3K4 w - -|e4f6 h7h8 g4g8
897|Mas|e2f4|1R3bk1/p4p1p/2R2Pp1/6r1/3p1n2/P2P3P/5PPK/8 w - -|b8f8 g8f8 c6c8
897|Mc|f2h2|8/p2R2pk/6b1/3N2P1/3P4/1P6/r6r/4K3 w - -|d5f6 h7h8 d7d8 g6e8 d8e8
897|Mk|d8c7|2r2rk1/ppq1bpp1/4pn1p/6N1/3PNP1P/3Q4/PP1R2P1/1K5R w - -|e4f6 e7f6 d3h7
897|M|b4b5|2k2br1/p4Npb/1p2p2p/nK1P3P/B4BP1/2P5/P7/4R3 b - -|h7d3 c3c4 d3c4
897|P3|f4g4|8/6R1/2P4p/1K5k/6r1/6p1/P7/8 w - -|g7g4 h5g4 c6c7 g3g2 c7c8q
897|c|d4c2|8/1R4pk/5p1p/1p1Np3/1P4r1/8/2n2P1P/5K2 w - -|d5f6 h7g6 f6g4
897|gd|e2c4|r5k1/pp3p1p/2p1bbp1/3r4/2B5/2P1P2P/PP1N1PP1/2KR3R b - -|d5d2 d1d2 e6c4
897|h|c3c2|5bk1/5p1p/6p1/8/7P/1Q1qB1P1/2p2PK1/8 w - -|b3d3 c2c1q e3c1
897|m|d8d4|r3kb1r/pp3ppp/2n1pn2/8/2Pq4/5B2/P4PPP/RNBQ1RK1 w kq -|f3c6 b7c6 d1d4
897|zD1|e5d5|8/8/7p/3k2p1/6P1/3KP3/8/8 w - -|e3e4 d5e5 d3e3
897|zq1|d3d2|8/8/2p5/2k4p/p1P2p1P/P1P2P2/3K4/8 b - -|c5c4 d2c2 c6c5 c2b2 c4d3
898|1|a7a8|K7/2k5/p7/P7/8/8/8/8 b - -|c7c6 a8b8 c6b5 b8b7 b5a5 b7c6 a5b4
898|Mc|f1f2|r1br2k1/p5pp/1bp5/8/2P5/2Q5/PP3RPP/R1B3K1 b - -|d8d1 c3e1 d1e1
898|Mv|e1f1|5r1k/p1qN2pp/nppbQ3/3p4/3P4/2P1R2P/PB4P1/5RK1 b - -|d6h2 g1h1 f8f1
898|M|c5e6|2kr2r1/1pp1n2p/p1nqNp2/3p4/8/3P2PN/PPPQB1PK/R4R2 b - -|d6g3 h2g1 g3g2
898|M|g1f3|r1b2rk1/pp1n1p1p/2n3p1/2p1pPq1/P2pP1Pb/1P1P1N1P/1BPNK1B1/R2Q3R b - -|g5e3 e2f1 e3f2
898|M|g6e5|2kr2r1/p1pq1pBp/1p1pbP2/4n3/4B3/2PQ4/P1P3PP/R4RK1 w - -|d3a6 c8b8 a6b7
898|M|g8h7|8/2R2Bpk/7p/2p2P2/8/3r2PP/8/b6K w - -|f7g6 h7h8 c7c8 d3d8 c8d8
898|P4|c7d6|8/4b3/2KB4/3P4/p3k3/8/8/8 b - -|e7d6 c6d6 a4a3 d6c6 a3a2 d5d6 a2a1q
898|Pq3|g3c3|2R5/p7/1p6/5K2/6P1/1kr5/8/8 w - -|c8c3 b3c3 g4g5 b6b5 g5g6 b5b4 g6g7 b4b3 g7g8q
898|kP3|g7f7|7k/5R2/5P2/6P1/5PK1/8/7p/7r b - -|h1g1 g4f5 h2h1q
898|p|h5h4|2kr3r/2p1bpp1/p3p3/1p1n4/1P1P2Pp/P2b1PR1/1P2N3/R1B1QKNq w - -|g3h3 h1h3 g1h3
898|v|d5b5|2r3k1/5p2/6p1/1R2p1Pp/p1p1P3/P1Pn1BP1/1P3PK1/8 b - -|d3e1 g2f1 e1f3
899|M2O|g6f4|4rnk1/pp2r2p/2p5/3p4/3P1nB1/2P4P/PP3P2/R5RK w - -|g4e6 g8h8 g1g8
899|d|b6b3|r5k1/4p2p/2b2pp1/3p2n1/r1pP4/1qQ1PP1P/4B1PB/2R2RK1 w - -|c3b3 c4b3 c1c6
899|e|d7b7|4r1k1/1R5p/5p2/5p2/3B3P/2P1p1P1/rP4P1/2K4R b - -|a2a1 c1c2 a1h1 d4e3 e8e3
899|im|b5d6|r2q1r2/1p3pkp/3N1b2/p1p5/2B1PPb1/8/PP1Q2PP/1R3RK1 b - -|f6d4 g1h1 d8d6
899|p|e5h8|7b/p3k3/1p1n2PP/2pP1B2/P5K1/8/2P5/8 w - -|g6g7 h8g7 h6g7
899|z1|e5f4|8/8/4kp2/1p5p/pP2Pp1P/P3K3/8/8 w - -|e3f4 e6f7 f4f5
901|Ms|f8f6|6k1/1R2n2p/p1n1prpQ/5p2/P4P2/8/q2p2PP/1R5K w - -|b7b8 c6b8 b1b8 e7c8 b8c8 f6f8 c8f8
901|Mx|e4e6|r3r1k1/p1bN2p1/4R1Qp/1p6/2pP4/2q5/P4PPP/4R1K1 b - -|c3e1 e6e1 e8e1
902|d|f2d4|rn3rk1/pp3ppp/4p3/1P1pN3/3q4/3B1P2/1PP3PP/R2Q3K w - -|d3h7 g8h7 d1d4
903|Mc|c6c5|rn1q1b1r/1b2nQpk/p2p3p/1pp5/4P1N1/8/PPP2PPP/RNB1K2R w KQ -|g4f6
903|M|f3f7|1Q6/5qk1/1pp3Np/p2p2pP/P2P4/1P1n2P1/8/6K1 w - -|b8h8
903|Pq1|a3b4|8/8/pp4p1/6K1/1k5P/8/8/8 w - -|g5g6 b6b5 h4h5 b4a3 h5h6 b5b4 h6h7 b4b3 h7h8q
903|d|d4b2|r4rk1/4b1pp/p3p3/1p1pP3/2p5/P4P2/1qB1Q1PP/R4K1R w - -|c2h7 g8h7 e2b2
903|d|e1g1|3rk1nr/p1pq1ppp/2pb4/8/4PP2/8/PPP3PP/RNBQ1RK1 b k -|d6c5 g1h1 d7d1
904|4|c5d4|8/5p2/8/pB1Pp3/P2kPp2/5P1b/5KpP/8 w - -|d5d6 g2g1q f2g1
904|Mv3|g8h8|7R/8/1P3k2/6pp/8/6PK/1r5P/8 b - -|g5g4 h3h4 b2h2
905|Ma|g1g2|2r4k/4N1pp/3Q3b/8/1Pr5/5pP1/P4PRP/7K b - -|c4c1 g2g1 c1g1 h1g1 c8c1 d6d1 c1d1
908|MH|e8f7|2R5/pp2pk2/3pN1p1/3Pn3/8/1P6/6K1/r7 w - -|c8f8
909|Mch|f6d8|R2b2k1/5rpp/3p4/3BpP2/4P3/3P3P/1p4PK/2q5 w - -|a8d8
909|Mh|f2e1|4r1k1/5pp1/6b1/1Q1p3p/8/4qPPP/PP1RB3/4K1R1 b - -|e3g1
909|M|b2a2|6k1/7p/2p3p1/6q1/2P5/6bP/r1B1R1P1/5Q1K w - -|e2e8 g8g7 f1f8
910|MvdB|b7a8|Bn4k1/p1p1bppp/8/2r2b2/8/P1B1P3/1P1N1P1P/2KR4 b - -|c5c3 b2c3 e7a3
910|af|d1d4|2r3k1/1p4pp/p3p3/8/3R1nP1/8/PPr4P/1K2Q3 b - -|c2c1 e1c1 c8c1 b1c1 f4e2 c1d2 e2d4
912|M|g2f1|3r2k1/5pp1/qR3n1p/3p1Q2/3P4/6P1/5P1P/1Rr2BK1 b - -|a6f1
912|M|h7h6|r3kb1r/pp1b2p1/1q2p2p/3n1pB1/3N4/2P2B2/PPQ3PP/R4RK1 w kq -|f3h5 g7g6 h5g6
912|c|d2f3|1r2kbnr/2p2ppp/p1p2q2/4p3/4P3/2Q2N2/PPP2PPP/R1B1K2R b KQk -|f8b4 c1d2 b4c3
912|i|f2g2|5r1k/4rppP/3p3p/2pBp2P/2P1P3/2qP2R1/1R4Q1/5K2 b - -|c3c1 f1e2 c1b2
913|M|e5e6|5k2/r4Ppp/2p1P1r1/pbN4Q/8/2P5/q6P/1R2R2K b - -|a2g2
913||a6c5|r5k1/r2q1pbp/2b1p1pn/QpNpP1B1/3P2P1/5N1P/PP3P2/2R2RK1 b - -|a7a5 c5d7 c6d7
914|3|a5a4|r5k1/1r5p/1PR2ppP/4p3/p3P1P1/8/2R4K/8 w - -|c6c8 a8c8 c2c8 g8f7 c8c7 b7c7 b6c7
914|M|h3d7|4r1k1/3B2p1/1pn3p1/3p2P1/3P4/2P2P2/r1P4Q/qNKR3R b - -|a1b2 c1d2 b2c2
914|d|f5f6|r4rk1/2p2p2/pq1b1Q1p/1p1P4/3Pp3/2P4P/PPB2PP1/R4RK1 b - -|d6h2 g1h2 b6f6
915|M7|g4f4|8/8/6k1/5p2/PR3K2/1R2PPP1/8/3q4 b - -|d1d6
915|MsC|e2e4|r4rk1/3R2p1/7p/1pq5/4Q3/8/5PPP/1R4K1 b - -|c5f2 g1h1 f2f1 b1f1 f8f1
915|Mv|g1h1|8/3R3p/6pk/8/6PP/r2BKP2/8/7r w - -|g4g5 h6h5 d7h7
915|M|g3g4|6k1/p4ppp/4q3/8/6P1/3QPP1K/1r5P/5R2 b - -|e6h6 h3g3 h6h2
915|a|a8b8|1q5r/pb1k4/1p2pp2/3p2p1/1B1P2Q1/P3PP2/1P4PP/5BK1 w - -|f1b5 b7c6 b5c6 d7c6 g4e6
915|h|d2c4|3r2k1/pp4pp/5pb1/1P5P/2n3P1/4K3/4B3/3R4 w - -|e2c4 g8f8 d1d8
915||e1e2|4kb1r/R2b1pp1/8/3pPp1p/2rP4/P1q2N2/4RPPP/2BQ2K1 b k -|c3c1 d1c1 c4c1
916|M3|c7c4|7R/p4p2/1p2p1p1/4Pk1p/P1r2P2/5K1P/6P1/8 w - -|g2g4 h5g4 h3g4
916|MA|a8a4|5rk1/2p2pp1/2N5/8/r7/1PbPP3/2P5/2KR4 w - -|c6e7 g8h7 d1h1 a4h4 h1h4
917|M|g5h6|2r2rk1/1p1b1pp1/p3p2P/q2p4/3P1P2/3R4/2n3QB/1KN2B1R b - -|a5a1
917|fD|b7f7|r3r3/p4R1k/5n2/2pp1N2/5p2/8/P4PPP/4R1K1 b - -|h7g6 f7g7 g6f5
918|m|e1e6|2r2rk1/p3q2p/b3Rbp1/3p4/2pN1P2/2P3N1/PP4PP/1R1Q2K1 b - -|f6d4 d1d4 e7e6
919|q6|d4f2|8/8/8/5p2/1K6/1P1q4/2k2Q2/8 b - -|d3d2 f2d2 c2d2 b4c5 f5f4 b3b4 f4f3 b4b5 f3f2
919||g7g8|6kr/3q4/p2p1np1/2pPp2n/2P5/2N1N1P1/1P3RKP/5Q2 w - -|f2f6 h5f6 f1f6
920|Mc|g8h8|2rq1r1k/p2b2pp/1pn5/2pB1pbQ/3p1N2/P2P2P1/1PPB1P1P/R3R1K1 w - -|f4g6
920|Mv|b5b4|4rk2/2p2p2/3p2p1/8/1pq3p1/8/PK1Q1PP1/4R3 w - -|d2h6 f8g8 e1e8
920|e3|a6a3|8/6k1/8/2P3p1/3P2P1/R2K4/6r1/8 b - -|g2g3 d3e4 g3a3
920|f7|b8b3|8/5ppk/p3p3/2Q5/8/Pr5P/6PK/3r4 w - -|c5h5 h7g8 h5d1
921|ME|h5g6|r2qkb1r/pp1nnppp/2p1p1b1/8/3PN3/3B1N1P/PPP2PP1/R1BQ1RK1 w kq -|e4d6
922|MW|e5e4|2r5/5q1k/6p1/P6p/3BQ3/6P1/4P2P/6K1 b - -|c8c1 g1g2 f7f1
922|M|e7e8q|4Q3/q5pk/p1p2p2/1p5p/8/1BP4P/Pr1r1PP1/R3R1K1 b - -|a7f2 g1h2 f2g2
922|g|b3c3|r4rk1/p4pp1/1pp1b2p/4q3/2B5/2Q1P3/PP3PPP/3R1RK1 b - -|e5c3 b2c3 e6c4
922|q1|b4b3|8/8/1p3Kpp/8/P5P1/1k5P/8/8 w - -|f6g6 b3a4 g6h6 b6b5 g4g5 b5b4 g5g6 b4b3 g6g7
922||c4d5|rn3rk1/pb2pp1p/1pq3p1/2pBPn2/5B2/3Q4/PPP2PPP/RN3RK1 b - -|c6d5 d3d5 b7d5
923|d|d6d4|rnb2rk1/1p3pp1/p3p2p/8/2Pq2n1/2NB4/PP3PPP/R2Q1RK1 w - -|d3h7 g8h7 d1d4
923|d|d8d4|r1b2rk1/pp4pp/4pn2/8/3q4/3B4/PP3PPP/R2QR1K1 w - -|d3h7 g8h7 d1d4
924|x|f1d1|2rr2k1/5ppp/p3p3/1p6/3R1P2/PqP5/1P3QPP/3R3K b - -|b3d1 d4d1 d8d1
925|M|c6b4|2kr3r/2pq1pp1/1p2pn2/p6p/Pn1P4/2B1PQP1/5P1P/R1R3K1 w - -|f3a8
925|Pq1|c4c5|8/8/8/2K1p3/4k3/2P5/8/8 b - -|e4d3 c3c4 e5e4 c5b5 e4e3 c4c5 e3e2 c5c6 e2e1q
925|d|b3e3|q3r3/k1p2pp1/p7/4b2p/2PN4/4Q2P/P4PP1/1R4K1 b - -|e5h2 g1h2 e8e3
925|e|g7h6|R7/2p5/3p2kp/4p3/4P3/2P2rq1/1P4P1/2Q3K1 w - -|a8g8 g6h7 g8g3
925|f|d8e8|4r3/6p1/p3Nnkp/1p6/2n5/2PbB2P/P3qPP1/R2Q2K1 w - -|e6f4 g6h7 f4e2
925|f|h2h3|2r3k1/p4ppp/8/2b5/4n3/1P3N1P/1PP3P1/2B2R1K b - -|e4g3 h1h2 g3f1
926|f|h6g5|5rk1/1pp1qp2/p1n1bn2/6p1/7r/6QP/PP3PP1/RB2R1K1 w - -|g3g5 g8h8 g5h4
926|h|f3g3|2kr3r/ppn3p1/2pqp1p1/4np2/2PP4/3BB1QP/PP3PP1/R4RK1 b - -|e5d3 g3d6 d8d6
927|ME|a8c6|3qkb1r/3nnppp/2b1p3/1N1pP1B1/3P4/5N2/1PP2PPP/Q3K2R w Kk -|b5d6
927|M|c8f5|r3Rrk1/pp3npp/2p5/5b2/8/Q4P2/PPP3Pq/1K2R3 w - -|a3f8
927|c|c1f4|r1b3nr/pp2kppp/2pp2q1/4n3/B2QPB2/2N5/PPP2PPP/R4RK1 b - -|e5f3 g1h1 f3d4
928|M3|e1e6|8/p7/2R1R3/3r2k1/5pp1/2P5/PP3P1P/6K1 b - -|d5d1 e6e1 d1e1 g1g2 f4f3 g2g3 e1g1
928|MR|g2h2|2k4r/ppp3b1/3p4/3P1p2/P3p1p1/2P2nP1/1PN2P1Q/3RR2K b - -|h8h2
928|M|h7h6|2rqr3/1b3Qp1/p3pb1k/1p2N3/8/2N5/PP3PPP/2R3K1 w - -|f7g6
929|M|a5c3|r3r1k1/p6p/2Q3pP/2Pp1p1n/3P1P2/P1q3P1/5K2/1R2R3 w - -|e1e8 a8e8 c6e8
929|d|d6e5|r1b2rk1/ppp2ppp/8/3qb3/8/P2BP3/1P3PPP/R1BQK2R w KQ -|d3h7 g8h7 d1d5
929|f|a1c1|2rr2k1/R5pp/p7/1b3p2/1P2p3/P3B2P/5PP1/2R3K1 b - -|c8c1 e3c1 d8d1 g1h2 d1c1
930|M3|f2g3|5r2/1p6/2p4p/2P1p1k1/1P2R2R/6K1/6PP/r7 b - -|a1a3 e4e3 a3e3
930|f|b7a5|1r6/2R1B3/4p2p/n3k1p1/2P5/7P/6P1/6K1 w - -|c7c5 e5d4 c5a5
930|f|d7h7|8/7R/2p1np1p/1p2b2P/1k2K3/1P6/8/3B4 b - -|e6g5 e4f5 g5h7
931|ML|g7h6|2q3bk/4R3/7p/4Np2/8/7P/1Pr2PPK/8 w - -|e5g6
931|M|c6d4|2k2bnr/ppp2ppp/6q1/4p3/Q1pnP3/2N2B2/PP3PPP/R3K2R w KQ -|a4e8
931|M|d2b2|8/5pkp/p3p1p1/1p3q2/1P1P2R1/3r3P/1Q3PB1/5K2 b - -|d3d1 f1e2 f5d3
931|Pq1|f4g5|8/8/8/2p3K1/1k6/1P3P2/6P1/8 b - -|b4b3 g5g6 c5c4 f3f4 c4c3 f4f5 c3c2 f5f6 c2c1q
932|MvsL|c6d7|3rr1n1/2qb1p1k/1p1p2pp/4p1n1/p1P1P2N/P3P1NP/1PB2QPK/3R1R2 w - -|f2f7 g5f7 f1f7 h7h8 h4g6
932|Pq|f7b3|8/2p3p1/8/6K1/1k6/1B5P/5PP1/8 b - -|b4b3 g5g6 c7c5 g6g7 c5c4 f2f4 c4c3 f4f5 c3c2 f5f6 c2c1q
932|d|d2g5|r1bq2k1/pp4bp/2p1prp1/6B1/3PB3/2P5/PP4PP/R2Q1RK1 b - -|f6f1 d1f1 d8g5
932|i|d8g8|6rk/1p2b3/p1p2p2/2P2p2/1P1P4/4P1r1/1P3KP1/R2R4 w - -|d1h1 h8g7 f2g3
933|v|c8b7|r4bnr/pkp3pp/2np1q2/3Qp3/4P3/8/PPP2PPP/RNB1K2R w KQ -|d5b5 b7c8 b5c6
934|ME|c8a6|r2qkb1r/3nnp1p/b2pp1p1/1NpP4/4P3/5N2/PPP2PPP/R1BQ1RK1 w kq -|b5d6
934|Pq1|a3a4|8/1p6/8/7p/P4K1P/1k6/8/8 b - -|b3a4 f4g5 b7b5 g5h5 b5b4 h5h6 b4b3 h4h5 b3b2 h6g7 b2b1q
935|M|h7g6|4rrk1/1q1n4/p1p1pppP/1p6/P1pPP3/2P3Q1/5PP1/R2R2K1 w - -|g3g6 g8h8 g6g7
935|P1|e5d5|8/1p6/3p4/PK1k4/8/8/8/8 w - -|b5b6 d5c4 b6b7 d6d5 a5a6 d5d4 a6a7 d4d3 a7a8q
936|f|f5h5|2k5/1p3p2/p1bp1P2/P1p1p2R/2P4P/3P3K/1r6/5R2 b - -|c6g2 h3g3 g2f1
936||b1e1|4rnk1/1pq2pp1/p1p4p/3p1B2/1P3N2/4r2P/P4QP1/4RR1K b - -|e3e1 f1e1 e8e1 f2e1 c7f4
937|M2|a3a2|8/8/1k6/p7/P1p3PR/2P5/K1n2r1P/1N6 b - -|c2b4 a2a1 f2a2
937|M2|h8g8|r4bk1/pp3Npp/5q2/3Q1b2/3P4/2P3P1/PP3P1P/R3n1K1 w - -|f7h6 g8h8 d5g8
937|M|e1e3|8/4Npp1/6bk/8/2P2PP1/R2rR3/2r5/6K1 b - -|d3d1 e3e1 d1e1
937|f|g8h7|3rr3/pp3p1k/3pq3/2pN1pQp/4P3/1P5P/P5P1/4R2K w - -|d5f6 e6f6 g5f6
937|x|c7d8|3Q2k1/pp1rBp1p/q4bp1/4p3/P3P3/1P6/5PPP/2R1R1K1 b - -|d7d8 e7d8 f6d8
938|1|b6b7|8/1P6/3k4/3P4/5p2/5Kp1/8/8 b - -|d6c7 d5d6 c7b7 d6d7 b7c7 d7d8q c7d8
938|MB|f7f6|rnbqr1kb/pppn3p/5ppB/4p3/4P3/2PB1NQ1/PP3PPP/RN2K2R w KQ -|d3c4 e8e6 c4e6
938|MxC|b8e8|4r1k1/2p1rppp/p1Qp4/1p6/5P2/8/PqP3PP/R3R2K w - -|c6e8 e7e8 e1e8
938||g7c7|7k/2R5/p6B/2b5/7P/1P6/5rP1/7K b - -|f2f1 h1h2 c5d6
939|MH|g4f5|1r3rk1/p1p2p1p/4n1pR/4pbP1/2P1N3/PP2P3/1KB5/2R5 w - -|e4f6 g8g7 h6h7
939|M|d5e7|5Q2/pp1rnp2/2p1q1k1/4PbPp/5P2/1P6/P4BP1/4R1K1 w - -|f8h6
939|M|d8f6|5r1k/pp5p/5qbP/2pR4/5Pp1/2Q5/1P4P1/2K5 w - -|c3f6 f8f6 d5d8 g6e8 d8e8 f6f8 e8f8
939|M|e2d2|r2r2kn/1p4p1/2p4p/3b1P1P/4pP2/pP2P3/P1BQ4/qNKR3R b - -|a1b2
939|P5|f8g7|8/6k1/4K1P1/n4P2/8/8/8/8 w - -|f5f6 g7g6 f6f7 g6g7 e6e7 a5c6 e7e8 g7f6 f7f8q
940|MP|g1f1|r4k1r/pQp2Ppp/3p4/1B6/8/4Pn1b/PPP1N1pP/R2K1R2 b - -|g2f1q
940|M|f6d8|3b2k1/pbr2rpp/4N3/1p6/6P1/P1P5/1P3P1P/1K1R4 w - -|d1d8 f7f8 d8f8
940|f|a4a3|2r5/5kpp/3Qp3/2p5/4P3/pqP4P/5PP1/4R1K1 w - -|d6d7 f7f8 d7c8
940||g6g7|4Q3/6k1/3q1p2/2p5/3p2P1/7r/P1P1R3/6K1 w - -|e2e7 d6e7 e8e7
941|MC|f1g1|r5k1/pRp3pp/4pq2/4N3/3Pn1Q1/2P5/P1P3PP/6K1 b - -|f6f2 g1h1 f2e1
941|Mv|b1c3|rnb1k1nr/pppp1ppp/5q2/2b1p3/P3P1Q1/2N5/1PPP1PPP/R1B1KBNR b KQkq -|f6f2 e1d1 f2f1
941|d|b1b7|r6k/pRb2qpp/2p1b3/2P2p2/3Pp3/P3P2P/2Q2PPN/5RK1 b - -|c7h2 g1h2 f7b7
941|f|d4c2|5rk1/ppp3pp/5p2/3Nbb1P/8/P7/1PnB1P2/2K2B1R w - -|d5e7 g8f7 e7f5
941|z1|g4f4|8/8/8/4p3/p1K1Pk2/P7/8/8 w - -|c4d5 f4f3 d5e5
942|fh|h2h4|r3k2r/pppn1ppq/3bp1p1/8/2B1NPnP/3PB1P1/PPP3Q1/R4RK1 b kq -|g4e3 e4d6 c7d6
942|f|b7c7|5bk1/p1R2p2/6p1/8/P7/2P2N1P/2r2PP1/6K1 b - -|c2c1 g1h2 f8d6 g2g3 d6c7
943|MxC|f7f2|5r1k/6pp/p2Q4/2p1p3/P7/1P1P4/2Pq1rP1/R4RK1 w - -|d6f8 f2f8 f1f8
943|M|g5f6|rnb2rk1/pp1p1ppp/1q2pB2/2b5/4P3/2N2N2/PPP2PPP/R2QKB1R b KQ -|c5f2 e1d2 b6e3
944|5|f6g6|8/3N4/6k1/3p2p1/2nP2K1/p1P5/P7/8 w - -|d7e5 g6f6 e5c4
945|MH|b2b1q|1R6/6pk/6Np/P1p4P/2n5/6P1/5P1K/1q4r1 w - -|b8h8
945|MsB|f3d2|1k1r3r/p2p2q1/1p2p2p/2b2p2/4b3/2P1P1PN/PP1NQPPR/2KR4 b - -|g7c3 b2c3 c5a3
945|M|d3d7|4r1k1/pppQ1ppp/8/8/5B2/P1P5/1q4PP/RN3K2 b - -|b2e2 f1g1 e2e1
945|M|e2g2|7k/pp3q2/2p3R1/3p1p1K/3P2r1/P1P1P3/1P1Q2R1/8 b - -|f7g6
945|M|f8e8|r1bqr1k1/p4p2/4p1nQ/3pb1N1/8/2N5/PP3PPP/R4RK1 w - -|h6h7 g8f8 h7f7
946|M7|h2h3|kr6/p1p5/2p1RQ2/2Pp3p/P4pp1/5P1P/6P1/7K b - -|b8b1 e6e1 b1e1 h1h2 g4g3
946|MfC|f8e8|r1b1r1k1/pp3ppp/1q6/4N3/Pn1PP3/1Q6/5PPP/R2R2K1 w - -|b3f7 g8h8 f7e8
946|Mks|f2f4|3k2r1/1p5p/p1np4/8/3qPRb1/2N5/PPP4P/R3QB1K b - -|g4f3 f4f3 g8g1
946|Mr|g6e4|8/8/8/8/2B1Q2P/PP5k/3r4/7K b - -|d2d1 e4e1 d1e1 c4f1 e1f1
946|Ms|h7h6|2r1r2k/p5p1/1pn2qbp/2pBpp2/8/2PP1P1R/P1P1NKP1/R6Q w - -|h3h6 g7h6 h1h6 g6h7 h6f6
946|MvC|e8a8|r4bk1/3Q1ppp/4p3/4P3/4q3/4B1P1/5R1P/6K1 w - -|d7f7 g8h8 f7f8 a8f8 f2f8
946|M|d1d2|7R/1p1k1p2/p3b3/P1K5/2p5/2P2P2/1R1r2r1/8 w - -|b2b7
946|M|f1f8|1k1r1R2/pp6/2p4p/2b1P1pQ/6P1/1PPb4/PB5P/R6K b - -|d3e4 f8f3 e4f3
946||c4b5|8/p7/3k4/1P1PN3/4K3/5P2/PP6/7r b - -|h1e1 e4d4 e1e5
947|Mc|g3f2|4r1k1/4rppp/pq4n1/3R4/6N1/1P3P2/P2Q1BPP/4R1K1 b - -|e7e1 d2e1 e8e1
947|M|d7f8|1br2Nk1/1p3ppp/p2qp3/3p2B1/3Pn3/2P4P/PP2QPP1/R4RK1 b - -|d6h2
947|M|g8f8|3r1k2/p4p1p/1pp2P2/4qB2/8/7P/PP4Q1/7K w - -|g2g7 f8e8 g7g8
947|M|h1h2|8/6R1/7p/6pk/7P/1p3PP1/2bK1B1r/8 w - -|g3g4
947|f|h4h3|8/pp1k3r/2p3N1/4P3/3P4/7p/PP6/5K2 w - -|g6f8 d7e7 f8h7 h3h2 f1g2 h2h1q g2h1
947||f6g5|6n1/3Rr1kp/p3Q1q1/5pp1/5P2/P6P/1PP5/6K1 w - -|d7e7 g8e7 e6e7
948|ME|f8g8|r5rk/1bn3pp/7N/pqp5/1pN5/1PPP2BP/1P4P1/4R2K w - -|h6f7
948|M|b7d5|r2r1k2/2p1qp2/1p5p/3b4/p1P2nB1/P1QPn3/1P1N2PP/2K1R2R w - -|c3h8
948|M|d6e5|4r2k/pp2P2p/8/2p1p1BP/P1Pn2p1/1P4P1/6B1/6K1 w - -|g5f6 h8g8 g2d5 d4e6 d5e6
948|M|d7e5|3q2k1/4bppp/pp2p3/4n3/bPP5/PN1Q1P2/2B3PP/7K w - -|d3h7 g8f8 h7h8
948|M|e7d6|1k6/prp3b1/2Qq4/3Pp2p/2R5/P3P3/1P3P2/1K6 w - -|c6e8 d6d8 e8d8
948|M|g3h2|2R1B3/8/8/4n3/7P/kr6/6PK/8 b - -|e5g4 h2g1 b3b1 c8c1 b1c1
948|e4|h7g6|4b3/p7/4p1kp/1p1pP3/1PpP3K/P1P5/8/3B4 w - -|d1h5 g6f5 h5e8
948|f|f8b4|r1bqk2r/pp3ppp/5n2/3p4/1b1P4/7P/PP1N1PP1/R1BQKB1R w KQkq -|d1a4 c8d7 a4b4
948||g1h2|7k/6p1/3R3p/2pN4/P7/1P2b2P/3r2PK/8 b - -|e3f4 d5f4 d2d6
949|MA|f6b2|3r1rk1/pp3pp1/6p1/3N4/4Q3/P7/1q3PPP/R5K1 w - -|d5e7 g8h7 e4h4
949|MR|d3h3|5bk1/1R6/6pp/p1pNp3/2P1PpP1/7r/8/4K3 w - -|d5f6 g8h8 b7h7
949|Ms|c8f5|r2q2r1/ppp2p1k/2n3p1/3p1b2/1P6/2Q1R3/PB3PPP/R5K1 w - -|e3h3 f5h3 c3h3 d8h4 h3h4
949|M|f1g1|6Bk/4p3/b2qPr2/2pPb3/1pP1Q3/1P5P/6P1/1R1N2K1 b - -|e5h2 g1h1 f6f1
949||a5a6|8/6kp/PQr1r1p1/2P2p2/2P2P2/7P/6PK/8 b - -|c6b6 c5b6 e6b6 a6a7 b6a6 a7a8q a6a8
950|e|e2e3|8/8/p4k1p/2N2p2/5P2/4K3/P5Pb/8 b - -|h2g1 e3d3 g1c5
951|M|c7c6|k7/p4p2/1pr1p3/4P3/2nP4/1N1K1Pp1/R5Pq/R7 w - -|a2a7 a8b8 a7a8 b8c7 a1a7
951|M|h6g7|2r3k1/4npB1/4p3/1p1pP2Q/2r3P1/5N1R/PP3q1P/R6K b - -|c4c1 a1c1 c8c1 f3g1 f2g1
952|M6|d7e7|5q2/4Q3/3P3k/6p1/8/P5K1/6P1/8 b - -|f8f4 g3h3 f4h4
952|MvdC|c4d3|4nrk1/pp1n2pp/1q6/3PpN2/4P3/3p1Q2/PPP3PP/5R1K w - -|f5e7 g8h8 f3f8 d7f8 f1f8
952|ea3|c3b4|1r6/2p3pp/3p1p2/p1p5/PkP1P3/1r3P2/5KPP/1RR5 w - -|b1b3 b4b3 c1b1 b3c4 b1b8
953|M|h2g3|r1b2rk1/ppp2ppp/3p4/4q3/3bP3/2N2PP1/PPBB2P1/R2Q1R1K b - -|e5h5
953|Pq1|d5c4|8/1p6/8/1p4p1/1Pk5/P4K1P/8/8 w - -|f3g4 c4b3 g4g5 b3a3 h3h4 a3b4 h4h5 b4a3 h5h6 b5b4 h6h7 b4b3 h7h8q
953|Pq1|f3e4|8/8/8/3K2kp/4P3/8/8/8 b - -|h5h4 e4e5 h4h3 e5e6 h3h2 e6e7 h2h1q
953|Pqh|c4b3|8/5p2/8/2p1K3/k4P2/1B6/8/8 b - -|a4b3 f4f5 c5c4 e5f6 c4c3 f6f7 c3c2 f5f6 c2c1q
953|f|c5e4|r1b2r2/7k/1p2p3/p2Pp2B/2P1n2P/P5RP/5P2/R5K1 w - -|h5g6 h7h6 g6e4
955|4|d3b5|8/3k4/1Kp5/Pb1pBp2/5P2/8/8/8 w - -|a5a6 b5a6 b6a6 d5d4 e5d4
955|M3|a2a3|8/2p1k3/2p1p3/p3K1p1/3P2P1/PPP3R1/5r2/2R5 b - -|f2e2 g3e3 e2e3
955|M7|h3g3|8/8/4p3/R6p/1P3Q1P/1k3PK1/1r5r/8 b - -|b2g2
955|Mks|a1e5|r3r1k1/1p3pb1/1n5p/pPBPq3/2P1N1P1/P2Q4/2BK1P2/8 w - -|e4f6 g7f6 d3h7
955|Pq1|d3c4|8/8/8/p4kp1/P1K5/5P2/8/8 b - -|f5f4 c4b5 f4f3 b5a5 g5g4 a5a6 g4g3 a6b7 g3g2 a4a5 g2g1q
956|Mas|c3c2|Q7/p4pkp/4pqp1/8/3p1P2/P4R1R/1rr4P/6K1 w - -|h3h7 g7h7 f3h3 f6h4 h3h4 h7g7 a8h8
957|P5|f7g5|8/8/8/6N1/6P1/4kp1K/8/8 b - -|f3f2 h3g2 e3e2 g5h3 f2f1q
957|Pq4|f7d5|8/pB6/5K2/2pb4/3k2P1/P7/8/8 w - -|b7d5 d4d5 g4g5 c5c4 g5g6 c4c3 g6g7 c3c2 g7g8q
957|mh|e4f3|2k1r3/2p5/8/2Bp2Np/3P4/5bqP/6P1/4R1K1 w - -|e1e8 c8b7 g5f3
958|MdR|b5a3|3R4/5ppk/1N5p/2n1p3/4P3/N4PP1/2rn3P/5BK1 b - -|d2f3 g1h1 c2h2
958|P1|g5g6|1k6/8/2p3K1/p1P2p1p/P2Pp2P/4P3/8/8 b - -|f5f4 e3f4 e4e3 f4f5 e3e2 f5f6 e2e1q
958|c|g2g4|r3k2r/p1p2ppp/1bp1b3/3P3n/6Pq/1N1B1P2/PPP4P/R1BQ1R1K b kq -|h5g3 h1g2 g3f1
958|f|g5e6|1kr2r2/pp4pp/4N3/3n4/3P4/qP6/P2Q2PP/1K1R3R b - -|d5c3 d2c3 c8c3
958|q1|f6f5|8/8/8/ppK2k1p/8/5P1P/1P6/8 w - -|c5b5 f5f4 b5a5 h5h4 b2b4 f4g3 b4b5 g3h3 b5b6
958|qD|e8h8|7q/6K1/p7/8/P7/1k6/6P1/8 w - -|g7h8 b3a4 g2g4 a4b5 g4g5
959|3|g7f6|4R3/5p2/1PK2kp1/7p/7P/1r6/8/8 w - -|b6b7 b3b7 c6b7
959|MfsC|c3e2|6rk/1p2p1r1/p3Q3/3B4/5q1P/8/PPP1N3/1K5R b - -|g7g1 h1g1 g8g1 e2g1 f4f1 e6e1 f1e1
959|Pq1|f5e4|8/8/5p1p/2K4P/4k3/pP6/P7/8 w - -|b3b4 f6f5 b4b5 f5f4 b5b6 f4f3 b6b7 f3f2 b7b8q
959|g|f3e3|6k1/5pp1/5b1p/1pq1pP2/7P/1P1BQ1PK/3r1P2/1R6 b - -|c5e3 f2e3 d2d3
959|p|g7h8|r4k1q/pp3p1p/3pnp2/3p4/8/3B2RR/PPP2P1N/6K1 w - -|h3h7 f8e7 h7h8
960|1|a5b4|8/8/1p5p/3pk1p1/Pp4P1/2P1K3/8/8 w - -|c3b4 d5d4 e3d3 e5d5 a4a5 b6a5 b4a5 d5c5 a5a6
960|D|e5d5|8/3k1pp1/7p/3R4/2p5/5P2/6r1/3K2B1 b - -|d7e6 d5c5 g2g1
960|Ms|d3h3|5rk1/p4qpp/1pp5/3pR3/P2P3n/7Q/1PP2PPP/3R2K1 b - -|f7f2 g1h1 f2f1 d1f1 f8f1
960|c|c4d4|8/4B2p/6p1/8/3r4/P7/5kPK/8 w - -|e7c5 f2e2 c5d4
960|z1|c1b2|8/8/7p/k1p1p1p1/2P1P1P1/1pP4P/1K6/8 b - -|a5a4 b2a1 a4a3 a1b1 b3b2
961|M|e5h8|2r1k2B/pp2pp1p/6pb/8/3n4/8/P4PPP/4KBNR b K -|c8c1
961|M|f3f4|r7/p3Q3/6p1/4pp2/5k2/3P3P/P1q2P2/1r3RK1 w - -|e7h4 f4f3 h4g3 f3e2 g3e3
962|6|e6d6|6Q1/1p6/3k1p2/pP3p2/P2q4/3p3P/6P1/4K3 w - -|g8d8 d6e5 d8d4
962|D3|b6b7|3k4/1K5R/p1p5/4r2p/2P5/8/PP6/8 b - -|e5e7 h7e7 d8e7 b7a6 h5h4
962|gd|d7e5|r4rk1/ppq2pp1/4p2p/3pn3/6b1/2P2NP1/PPQ1BPP1/3RR1K1 w - -|f3e5 c7e5 e2g4 e5e1 d1e1
962|m|b7e4|r2q1rk1/4bpp1/p3pn1p/1p6/3pb1N1/P4Q1P/BPP2PP1/R1B2RK1 w - -|g4f6 e7f6 f3e4
963|f|e2e4|5k2/p5b1/2p5/2P4Q/2PprBKP/6P1/P1P5/5q2 w - -|h5f5 f8g8 f5e4
963|gc|c2d3|3r4/6p1/B7/4k2p/8/3b4/PP2nPPP/4R2K w - -|a6d3 d8d3 e1e2
964|MW|e4f3|r7/pp6/q1p1b1p1/4kp2/7Q/5p2/1PP3PP/3R3K w - -|h4d4
964|cP|e3d4|r5k1/6pp/1b6/1p2P3/3B4/8/p4RPP/Q5K1 b - -|b6d4 a1d4 a2a1q d4a1 a8a1 f2f1 a1f1
964|f|d6c4|6k1/4n1bp/8/3Pp3/1PN1Ppn1/3Q4/1B1N3q/3K4 b - -|g4f2 d1c2 f2d3
965|MH|e3g2|R7/3P1k2/p4p2/4p1p1/4PnP1/P4PK1/6N1/6r1 b - -|g1g2
965|MW|d2c3|2r2rk1/pp3p1p/1b4p1/3pP1NP/2q5/2B5/PK4P1/1Q1R3R b - -|c4c3
965|MsB|c7c6|2kr3r/pp1n1ppp/2p1b3/8/3P1B2/3B1N2/Pn4PP/R1R3K1 w - -|c1c6 b7c6 d3a6
965|M|f1g1|r3k2r/ppp2pp1/2np4/4p3/4Pbqp/2PP1N2/PP2BP2/RN1Q2RK b kq -|g4h3 f3h2 h3h2
966|4|e1d2|8/8/3p4/p1pP4/P1P5/6p1/3K2k1/3B4 b - -|g2f2 d2d3 g3g2
966|MR|c7b7|8/1R1N2kp/6p1/1p3p2/7P/1P3nP1/5r2/5B1K b - -|f2h2
966|e|h2f4|1k6/2p5/p7/8/p4b1p/P4B2/1r6/3R3K w - -|d1d8 b8a7 d8a8 a7b6 a8b8 b6a5 b8b2
966|q3|f6f5|8/8/2r1k3/5p1R/5PpP/8/6K1/8 w - -|h5h6 e6d5 h6c6 d5c6 h4h5 c6d5 h5h6
967|4|d4e5|8/8/p2Pk2p/4b1p1/P7/7P/4KpPB/8 w - -|h2e5 f2f1q e2f1 e6e5 d6d7
967|Mrs|e1e5|r5k1/5p1p/6pb/1p1pRq2/1P1P1P2/1PP3P1/rB1R1Q1P/2K5 b - -|a2a1 b2a1 a8a1 c1b2 f5b1
967|h|e5d3|r1br2k1/pp3ppp/3qpn2/2pp4/4P3/2Pn1NQP/PP1NBPP1/R3K2R w KQ -|e2d3 d6g3 f2g3 d5e4 d3e4 f6e4 d2e4
967|iv|f3f2|2r5/4nkp1/7p/2rpPP1P/8/3K4/2N2R2/6R1 b - -|c5c3 d3e2 c3c2
967|vc|a5a4|3r4/4r3/5kp1/7p/R1p1BP2/1pP1K2P/1P3R2/8 b - -|d8d3 e3e2 e7e4
968|ME|e2g1|2r3k1/5p2/6pb/p2pP3/1pp3np/4Pq2/PP3PRB/2RQ2NK b - -|g4f2
968|MhC|a5e1|1r4k1/p4ppp/2p2pb1/2P5/3P4/1R5P/P1B2rP1/2K1b1R1 w - -|b3b8
968|Mx|d3d1|1n2r2k/5Rpp/3Q4/8/p7/8/P1P3PP/2qR3K b - -|e8e1 d1e1 c1e1 f7f1 e1f1
968|p|h6g7|r2qk1nr/pb1pbpQp/1p2p1p1/8/3NP3/2NB4/PPP2PPP/R3K2R b KQkq -|e7f6 g7g8 h8g8
968|v|e2d3|8/8/3np3/p1k1p2p/PpB1P1pP/1P1KP1P1/8/8 b - -|d6c4 b3c4 b4b3 d3c3 b3b2 c3b2 c5c4 b2c2 c4b4
969|ME|a4d7|6rk/1p1b2pp/1n2p3/q2nN2N/1r1P4/R7/5PPP/R5K1 w - -|e5f7
969|MR|d1d3|5rk1/4pp1p/3p2p1/8/B4Q2/3R1nPP/P4r2/4R2K b - -|f2h2
969|MW|g4f4|2k5/pp1q4/7p/2P1r3/5Q1P/2R5/PP6/2K5 b - -|e5e1 c1c2 d7d1
969|M|e5d5|rn1r2k1/pR3pp1/4p3/3q4/n1p3P1/5Q1P/P1P2P2/4RK2 w - -|f3f7 g8h8 f7g7
969|e7|e2d1|8/p4pk1/1p6/8/4q3/P7/1P1R2PP/3K3R b - -|e4b1 d1e2 b1h1
969|h|b3c3|8/8/7k/1P6/2p5/p1r5/2K5/8 w - -|c2c3 a3a2 c3b2 c4c3 b2a2 c3c2 a2b2 c2c1r b2c1
969|zhD|b3a3|8/5p2/1k2p1p1/N2pP1P1/3P1P2/K7/8/8 b - -|b6a5 a3b3 a5b5
970|3|g4f5|8/4k3/4p3/R3PP1K/2p5/7P/8/2r5 b - -|e6f5 e5e6 e7e6
970|D1|e6f7|8/5k2/6p1/6Pp/p4K1P/P7/8/8 w - -|f4e5 f7e7 e5d5
970|M7|b8c8|2k5/5p2/pR1p3p/2pPp3/8/4P1q1/8/1R3K2 w - -|b6b8 c8d7 b1b7
970|MR|g3h2|6r1/8/1R1p1k2/1p5p/4PP1P/p6B/P6K/6n1 b - -|g1f3 h2h1 g8g1
970|MxC7|d1d4|3r2k1/p4ppp/1p2p3/4P3/1PrR2Q1/4R3/P4PPP/6K1 b - -|c4c1 g4d1 c1d1 d4d1 d8d1 e3e1 d1e1
971|MU|g6g5|r2q3r/pppnb2k/3pQn1p/6p1/3P3B/8/PPP2PPP/RN2R1K1 w - -|e6f7
971|M|e1f1|r1b5/pp1nbkp1/4p3/2p1P3/3pnP1q/3P1B2/PPP5/RNBQ1KN1 b - -|h4f2
971|P5|d7e7|8/4k3/7K/1n4P1/8/8/7P/8 w - -|g5g6 b5c3 g6g7 e7f7 h6h7 c3e4 g7g8q
971|Pq1|g6h6|8/8/p6K/7p/1P5P/2k5/8/8 b - -|c3b4 h6h5 a6a5 h5h6 a5a4 h6h7 a4a3 h4h5 a3a2 h5h6 a2a1q
971|Pq|d4c5|8/2R2pk1/1rN1p1pp/1bKpP3/1P3P2/8/6PP/8 b - -|b6c6 c7c6 b5c6 c5c6 d5d4 b4b5 d4d3 b5b6 d3d2 b6b7 d2d1q
971|P|e5b5|8/4ppkp/pQ4p1/Pq6/8/1n4PP/7K/8 w - -|b6b5 a6b5 a5a6 b5b4 a6a7 b3d2 a7a8q
971|v|e6f4|6k1/R4p1p/5P1b/8/5n2/1P4BP/P1r3PK/8 w - -|a7a8 h6f8 g3f4
972|MH|a3a2|6k1/6p1/2p3Np/6nP/8/6P1/p1r5/5R1K w - -|f1f8 g8h7 f8h8
972|Mf|d2b4|2rb1rk1/5ppp/3p1n2/3qpN2/1Q6/1P2P3/1B3PPP/RBR3K1 b - -|c8c1 b2c1 d5d1 b4e1 d1e1
972|Mv|d7d8|2krQb1r/ppp3pp/8/8/2Bp4/3P2B1/PPPq1PPP/R5K1 w - -|c4e6 c8b8 e8d8
972|M|g7c3|r4rk1/4pp1p/p2pb1p1/q6P/1p2P3/2B2P2/PPPQB1P1/1K1R3R b - -|a5a2 b1c1 a2a1
972|Pq|g4e4|8/8/pp1p4/3k2K1/PP2R3/8/6P1/8 b - -|d5e4 g2g4 d6d5 g5f6 d5d4 g4g5 d4d3 g5g6 d3d2 g6g7 d2d1q
972|f|f1f5|8/r7/3k3p/PKN2R1P/1p1P4/8/4n3/8 b - -|e2d4 b5b4 d4f5
973|1|f7e7|8/4K3/8/4k3/8/p7/P7/8 b - -|e5d4 e7e6 d4c3 e6d5 c3b2 d5c4 b2a2 c4c3 a2b1
973|M3|f3f4|8/6p1/5k1p/8/4RKPP/1r6/8/8 b - -|g7g5 h4g5 h6g5
973|MhC|a1d1|r5k1/3q1ppp/4p3/2P1P3/1P2QP2/8/3p2PP/3r1RK1 w - -|e4a8 d7c8 a8c8
973|Mx|d7d4|2Qr2k1/p4ppp/1p4q1/8/3r4/1P3PPb/P6P/2R1R1K1 w - -|e1e8 d8e8 c8e8
973|f|b5b6|8/3k2pp/1P3p2/2R1p3/1nNr2P1/5P2/5K1P/8 b - -|b4d3 f2e2 d3c5
973|p|f4f3|8/8/5p2/2p5/2P1P3/3Brp2/2P4k/5K2 w - -|f1f2 e3e1 f2e1
973|q6|b5c4|8/Q7/4p3/2pp1p2/P1k5/3q2P1/1P4K1/8 w - -|a7a6 c4d4 a6d3 d4d3 a4a5 c5c4 a5a6
973|v|d5b7|3rk1nr/1Qp1qp1p/p5p1/4P3/8/P7/1PP2PPP/2KR1B1R b k -|e7g5 c1b1 d8d1
974|MUH|a3a2|8/2R2p2/4pkp1/3rN2p/1p2KP2/8/p6P/8 w - -|c7f7
974|MsO|e3d4|5rk1/1pp4p/3p1qp1/3P4/1p1QP3/6Pb/PPN1P2P/R5K1 b - -|f6f1 a1f1 f8f1
974|Pq1|c4b4|8/1p6/6K1/p7/1k6/8/P6P/8 w - -|h2h4 b7b5 h4h5 b4a3 h5h6 a3a2 h6h7 b5b4 h7h8q
974|Pq6|b8d8|3Q4/8/8/K6p/P6k/8/8/6q1 b - -|g1g5 d8g5 h4g5 a5b6 h5h4 a4a5 h4h3 a5a6 h3h2 b6c7 h2h1q
974|hD|b3d2|8/6p1/7p/P7/5b2/6kP/1P1N2P1/5K2 b - -|f4d2 a5a6 d2e3
974|h|f6g4|r3k2r/2p1qp2/p1p1b1pb/3pQ2p/2PP2n1/1PN1P3/PB1N2PP/R4RK1 w kq -|e5h8 e7f8 h8f8
974|i|a3c2|8/p6r/3k1pp1/R2p1p1p/3P4/1P2P3/P1n2PPP/5K2 w - -|a5a6 d6d7 a6a7
974|r|f8f5|k7/1b6/p7/2Q2r2/3P4/P5RP/1q3rPK/6R1 w - -|g3g8 f5f8 g8f8 f2f8 c5f8
975|MfsC|d1d7|2r2rk1/pp1Q2pp/4pqp1/2P1R3/8/1P6/PB3PPP/2R3K1 b - -|f6f2 g1h1 f2f1 c1f1 f8f1
975|i|c2g2|5kr1/p4p1p/8/1p2Nn2/3n1P2/3P3P/PP4r1/4RK1R w - -|e5d7 f8g7 f1g2
976|ML|b7b2|6k1/5p2/p3p1pp/3pP3/4nPPP/P1r5/1R2b2N/R5K1 b - -|c3g3 g1h1 e4f2
976|Mf|g2h3|1r4k1/1r3pp1/8/1p1Np2P/pQ1bP2q/P4B1P/1PR5/5R1K b - -|h4h3 c2h2 h3f1
976|MsR|d4e5|3q1r1k/1p3prp/p1bPpNpQ/P1p1b3/2P4R/3B3P/1P4P1/4R2K w - -|h6h7 g7h7 h4h7
976|PD|f2f1|6k1/1PB1p2p/4P1p1/2p5/8/8/3b2PP/1K3r2 w - -|b1c2 d2g5 b7b8q
976|e7|h4h3|5R2/8/8/1k1K4/8/7p/8/q7 w - -|f8b8 b5a4 b8a8 a4b3 a8a1
977|MOH|c1d2|2r3k1/pp3p1p/6p1/5b2/3P1p2/4nPP1/PP1K3P/4RB1R b - -|c8c2
977|Mx|d2d8|2Qr3k/1p4pp/8/p3p1q1/P7/1P2p3/2P5/5R1K w - -|f1f8 d8f8 c8f8
977|P1|g4g5|8/8/8/5Pkp/4K3/8/8/8 w - -|e4e5 h5h4 f5f6 g5g6 e5e6 h4h3 f6f7 g6g7 e6e7 h3h2 f7f8q
977|Pq1|c5d4|8/8/4pK2/8/1p1k1P2/1P6/8/8 w - -|f6e6 d4c3 f4f5 c3b3 f5f6 b3c2 f6f7 b4b3 f7f8q
978|Pq1|e4e5|8/8/5pK1/4k3/8/8/7P/8 w - -|h2h4 f6f5 h4h5 e5e4 h5h6 f5f4 h6h7 f4f3 h7h8q
979|d3|f3f6|8/5p2/5rp1/7p/3RP1k1/6P1/4KP2/8 w - -|e4e5 g4f5 e5f6
979|f|f2d3|2r3k1/5pp1/pb5p/1p3N2/8/1NPn2PP/PP4K1/4R3 w - -|f5e7 g8f8 e7c8 d3e1 g2f1 b6c7 f1e1
979|g|d8e7|r4rk1/p2bqppp/1p6/2bR4/8/5N2/PPP1Q1PP/2K2B1R w - -|e2e7 c5e7 d5d7
979|h|e8b8|1r4k1/p4ppp/2p5/8/5n2/P1RP4/R2BrPPP/5K2 w - -|d2f4 e2a2 f4b8
980|3|a6a5|r3r3/4k1pp/2p1p3/p7/1P2R3/P7/6PP/4R1K1 w - -|e4e6 e7d7 e6e8 a8e8 e1e8 d7e8 b4a5
980|5|g5f6|8/3K4/5k2/pn6/1p1pP3/1P1N4/P7/8 w - -|e4e5 f6f5 e5e6
980|MR|e7a7|5k1r/R7/1p3pp1/7r/5P2/3B1n2/PP3R1P/7K b - -|h5h2 f2h2 h8h2
980|Pq|g7a1|8/5p2/1p5K/8/8/8/6P1/Qk6 b - -|b1a1 g2g4 b6b5 h6g7 b5b4 g7f7 b4b3 g4g5 b3b2 g5g6 b2b1q
980|x|g1h1|2r2rk1/p4pp1/2p1p2p/1pPpPn2/3P1R1P/P1P1qQP1/6PN/1R5K b - -|f5g3 f3g3 e3g3
980|z1|h6g5|8/8/1p2k1p1/p1p1P1p1/2P1K2P/1P6/1P6/8 w - -|h4g5 e6e7 e4d5 e7d7 e5e6
981|Mv|g6h5|8/1p3R2/3p1Q1p/2r1p1pk/q2nP3/6PP/7K/8 w - -|g3g4 h5h4 f6h6
981|P1|f4e5|8/8/6p1/3PkpP1/2K4p/7P/8/8 w - -|c4c5 f5f4 d5d6 e5e6 c5c6 f4f3 d6d7 e6e7 c6c7 f3f2 d7d8q
982|ME|d4e2|r1b1kb1r/pp1ppppp/8/4q3/1nP5/B7/3NNPPP/R2QKB1R b KQkq -|b4d3
982|ME|g1e2|rnbqkb1r/pp1p1ppp/4p3/2p1P3/2P2n2/1P6/PB1PNPPP/RN1QKB1R b KQkq -|f4d3
982|Mfs|f1f5|1k1r3r/p1p3p1/1p2Q2p/4bRq1/2P5/BP6/P5PP/2R4K b - -|g5c1 a3c1 d8d1 f5f1 d1f1
982|Ph|d2c3|8/5p2/8/7P/3k2P1/2Bp1K2/5P2/8 b - -|d4c3 h5h6 d3d2 f3e2 c3c2 h6h7 d2d1q
982|ers|e5d6|3r2R1/pp1bk2p/2pB4/5p2/8/1B6/P4r1P/R2K4 b - -|e7d6 g8d8 f2f1 d1d2 f1a1
982||d8d3|8/p4p2/1p3k2/1P6/2P1b3/3rKp2/P2R3P/8 w - -|d2d3 e4d3 e3d3 f3f2 d3e2 f2f1q e2f1
983|Ms|c4c1|r5k1/p4p2/1n1p1P2/3P2p1/3pQ1Pp/5B1P/P3R1K1/2q5 w - -|e4e8 a8e8 e2e8 g8h7 f3e4 h7h6 e8h8
983|d|d4e5|r7/1ppb1pkr/pb3n1p/4q3/1QB3pP/2N1B3/PP3PP1/4R1K1 w - -|e3h6 h7h6 e1e5
983|iv|a4b5|r4q1r/1pk2p1b/2p1p2p/1P1pP2P/1P1P1PB1/2N1Q3/1KP5/R6R b - -|f8b4 b2c1 a8a1
983|q3|g4h5|8/5k2/pr6/R6K/5P2/8/8/8 b - -|b6b5 a5b5 a6b5 h5g4 b5b4 g4f3 b4b3 f3e3 b3b2
984|Mr|g8g7|r1b5/6k1/p2P1bB1/2pQ4/1p3pp1/4q2P/PP6/R6K w - -|d5f7 g7h6 f7h7 h6g5 h3h4
984|M|d6d7|8/3P4/5pk1/4nN2/p3P1p1/r5Pp/1RP4K/8 b - -|e5f3 h2h1 a3a1 b2b1 a1b1
984|Pq1|d5c4|8/8/p7/P4p2/1PK3k1/8/8/8 b - -|f5f4 c4c5 f4f3 b4b5 f3f2 b5b6 f2f1q
984|Pq|h1h5|8/6p1/7k/1p5R/1K6/1P6/8/8 b - -|h6h5 b4b5 g7g5 b5a6 g5g4 b3b4 g4g3 b4b5 g3g2 b5b6 g2g1q
985|P1|h7g7|8/p5K1/8/1p5P/1P3p2/8/P5k1/8 b - -|f4f3 h5h6 f3f2 h6h7 f2f1q h7h8q f1a1
985|c|g4f4|8/2p2pk1/1p3n2/1P4p1/2P2q2/2Q3N1/5P2/6K1 w - -|g3h5 g7g6 h5f4
985||d2g5|8/7k/6pp/6Q1/8/7P/8/2K5 b - -|h6g5 c1d1 h7h6 d1e2 h6h5 e2f2 h5h4 f2g2 g5g4 h3g4 h4g4
986|3|d6d5|8/pp5p/4p1p1/1PPk1p2/P2r4/8/2R4K/8 w - -|c5c6 b7c6 b5c6 d5d6 c6c7 d4d2 c2d2
986|MsC|e6h6|4r1k1/ppp2ppp/3p3q/8/2P1r3/1P2PQ2/P5P1/2K1RR2 w - -|f3f7 g8h8 f7f8 e8f8 f1f8
987|1|b4a4|8/8/8/8/K5p1/1P5k/5P2/8 b - -|h3g2 b3b4 g2f2 b4b5 g4g3 b5b6 g3g2
987|MsC|c5c4|1r4k1/Q4ppp/4p3/P2p4/2p5/1q4P1/7P/5R1K w - -|a7f7 g8h8 f7f8 b8f8 f1f8
987|Pq1|f4g5|8/2p4p/8/6K1/1k4P1/5P2/8/8 b - -|c7c5 g5h6 c5c4 g4g5 c4c3 h6h7 c3c2 g5g6 c2c1q
988|MB|e8c8|2kr1b1r/p2n2pp/1p3p2/2pP4/5B2/3B1P2/PP3P1P/R3K2R w KQ -|d3a6
988|Ms|a7d7|4r2r/3R4/1R2N3/8/2P2N2/1P3B1P/K1k3P1/8 b - -|e8a8 f3a8 h8a8 d7a7 a8a7 b6a6 a7a6
988|M|h8g8|r5k1/pb3pp1/1p3q2/3p1B2/3b4/7Q/PP3PPP/4RNK1 w - -|h3h7 g8f8 h7h8
988|Pq1|c5d4|8/8/1p4p1/6p1/P2k2P1/1K3P2/8/8 w - -|b3b4 d4e3 b4b5 e3f3 b5b6 f3g4 a4a5 g4h3 a5a6 g5g4 a6a7 g4g3 a7a8q
988||c2c1q|8/1p6/p7/P7/2K5/4B3/1k6/2q5 w - -|e3c1 b2c1 c4c5 c1d2 c5b6 d2d3 b6b7 d3d4 b7a6 d4c5 a6b7
989|1|c3c2|8/8/p2Pk1p1/P3P2p/4p2P/4K1P1/2p5/8 w - -|e3d2 e4e3 d2c2 e3e2 c2d2 e2e1q d2e1
989|D5|c2e1|8/8/p2k2p1/2pP4/P1P1KP1P/8/8/4n3 w - -|f4f5 g6f5 e4f5 e1g2 h4h5
989|ML|g8h8|5b1k/7n/4p3/3pN3/p2P2Q1/P1q1P1PP/1p3PK1/8 w - -|e5f7
989|MW|e8d7|r1bq3r/pppk1npp/5n2/3p1P2/3P4/2B5/PPP1QPPP/R3KB1R w KQ -|e2e6
989|M|d1c1|7k/6p1/7p/3p4/2pP1P2/1pP1R2B/rP2R1KP/2q5 w - -|e3e8 h8h7 h3f5 g7g6 e2e7
989|P1|f7f5|8/8/7K/5p1P/5k2/8/8/8 w - -|h6g6 f4e4 h5h6 f5f4 h6h7 f4f3 h7h8q
989|f|f2f4|8/p4p1p/4n1pk/3p4/5PP1/2Q4K/7P/8 b - -|e6f4 h3h4 g6g5 h4g3 f4e2 g3f2 e2c3
989|z1|d4c3|8/p7/1p1k4/1P2p1p1/2P1P2p/2K4P/6P1/8 b - -|d6c5 c3b3 c5d4
990|M2|c8e6|8/6kp/1p2Qpp1/1P1p4/3P4/2P4P/2B2PP1/q1n3K1 b - -|c1e2 g1h2 a1g1
990|Ms|c4e4|5r1k/5r2/2p2qp1/P3p3/4Q3/2PP2pP/4R1P1/4R1K1 b - -|f6f1 e1f1 f7f1
990|M|c7e7|8/Q3R2p/6pk/3pqp2/1p6/1P6/P4PPP/6K1 b - -|e5a1 e7e1 a1e1
990|M|e5d7|r4rk1/1b1n1p2/p3pBpP/1p6/8/6R1/1KP2P1R/5B2 w - -|h6h7
991|M2|d6d2|5r2/ppQ1N1kp/5pp1/8/8/PB6/1P1r1qPP/R6K w - -|e7f5 g7h8 c7g7
991|MsC|f1a1|q3r1k1/1p4pp/2p2p2/1PPn4/8/1Q6/1B3PPP/R5K1 b - -|a8a1 b2a1 e8e1
991|M|d5d6|2r5/6kp/3PR1p1/4Pp2/5K1P/2P1P1P1/3n4/2R5 b - -|c8c4 e3e4 c4e4 f4g5 h7h6
991|P6|b7b8q|1QQ5/5ppk/4p2p/8/1q2P3/6PP/p4PK1/8 b - -|b4e4 g2h2 a2a1q c8g8 h7g6 g8f7 g6f7
991|e|a7b6|8/1pR5/1k6/p7/5K2/1r4p1/6B1/8 w - -|c7b7 b6c5 b7b3
992|M3|h2h4|4r1k1/R4pp1/5p2/3r3p/1R3K1P/5PP1/5P2/8 b - -|g7g5 h4g5 f6g5
992|MsC|f2e1|2k4r/ppp3pp/5r2/P4p2/8/6qP/1P1Q2P1/3Rb2K w - -|d2d7 c8b8 d7d8 h8d8 d1d8
992|Pq1|b5b6|8/8/1K6/3p4/4k3/1P2P3/8/8 b - -|e4e3 b3b4 d5d4 b4b5 d4d3 b6c7 d3d2 b5b6 d2d1q
993|MsC|a4c4|2k4r/ppp2pp1/4p3/4bb1p/2q5/7P/3Q1PP1/3R2K1 w - -|d2d7 c8b8 d7d8 h8d8 d1d8
993|gd|f3e5|r1bq1rk1/pp1n1pbp/2p2np1/4N3/8/2PBP1B1/PP1N1PPP/R2QK2R b KQ -|d7e5 g3e5 d8d3
994|df|d8d5|rnb1r1k1/ppp3bp/6p1/3q1p2/3PN3/2P1QN2/PP4PP/R3K2R w KQ -|e4f6 g7f6 e3e8 g8g7 e8c8
994|x|g2g4|7k/p1pp2p1/1p2p3/5q2/2P3Q1/5r1P/PP3P2/R4R1K b - -|f3h3 g4h3 f5h3
995|MdP|a8b8|1k6/pp6/3P1p2/1pP2N1p/5BnP/5KP1/r7/8 w - -|d6d7 g4e5 f4e5 f6e5 d7d8q
995|M|d4b6|5r2/7k/1B4pp/p7/P1P4P/1P4R1/3Q2P1/4rNK1 b - -|f8f1 g1h2 f1h1
995|M|g8h7|1R6/5p1k/4bK2/5NPP/8/1p6/5r2/8 w - -|g5g6 f7g6 h5g6
995|mh|f3h5|2kr4/ppp2ppp/2n2n2/7B/3b4/P1N1Q3/1PP3PP/R4RK1 b - -|d4e3 g1h1 f6h5
995|m|a8a2|3r2k1/1Q3ppp/8/8/7q/4P3/r4PP1/R2R2K1 w - -|d1d8 h4d8 a1a2
996|M3|b6f6|5r1k/5pRp/p4r2/1p1p4/4p2R/2P3P1/PP5P/6K1 w - -|h4h7
996|MB|f6d7|2kb4/3n1p1p/1p2p1p1/pB2B3/5P2/2P5/PP2KP1P/8 w - -|b5a6
996|MR|g2f1|8/6pk/p1p2p2/8/1P4Pn/P4P2/4r2P/R1B2BK1 b - -|h4f3 g1h1 e2h2
996|MvU|g1h1|2kn4/pppbq1p1/4p3/3p4/3P1P2/2PBP1p1/PP1N2P1/R2QR2K b - -|e7h4 h1g1 h4h2 g1f1 h2h1 f1e2 h1g2
997|M|f3e3|3r2k1/2q2p2/6p1/3Pp1PP/6B1/1p2Q3/1P6/1K1R1R2 b - -|c7c2 b1a1 d8a8 e3a7 a8a7
997|M|f8e8|2r1r1k1/7p/3p1p1B/pp1P1qpQ/8/1P6/P4PPP/4R1K1 w - -|e1e8 c8e8 h5e8
997|c|h8e8|2krr3/1bp3b1/1p3pp1/p2q1n1p/PnNP1P2/1P3N2/1B2BQPP/2R2RK1 w - -|c4b6 c8b8 b6d5
997|r|c4c3|2r3k1/6b1/3PR1p1/p6p/8/B1p4P/5PP1/6K1 w - -|d6d7 c8d8 e6e8 g8f7 e8d8
997|v|d5b5|6k1/5pp1/7p/1Q6/5n2/1P1P3P/2P2PP1/4qNK1 b - -|f4e2 g1h2 e1f1 b5e8 g8h7 e8e2 f1e2
998|M|b1b7|2Q5/1Rp3k1/4p2p/6p1/5qP1/5P2/P2rnRK1/8 b - -|f4g3 g2f1 g3g1
998|cD|e2g4|6k1/p6p/1p6/5p2/2n2PqP/2PR4/P4P2/3R2K1 w - -|d3g3 g4g3 f2g3
999|MO|f1g1|8/R7/5Np1/1b5p/5k2/5P2/3r2PP/6K1 b - -|d2d1 g1f2 d1f1
1000|MA|h6g5|r4rk1/ppp2pp1/8/2PNp1p1/4P3/1B2B3/PP2qP2/2KR4 w - -|d5e7 g8h7 d1h1 e2h5 h1h5
1000|MH|e4e5|k7/1p3ppp/5n2/1b2K3/1P3B2/P2r4/5PPP/R6R b - -|d3d5
1000|MW|f4e6|5q1k/p5pp/1pR1N3/2p3Q1/2Pp4/1P1Pr1P1/PB5P/6K1 b - -|e3e1 g1g2 f8f1
1000|xf|d3d4|8/5pk1/1q2p3/4N1b1/3Q2p1/2P3P1/1P4P1/6K1 b - -|g5e3 d4e3 b6e3
1001|d|d6e7|R2R4/4Kpk1/4b1p1/7p/5P1P/4r1P1/8/8 b - -|e6d5 e7d6 d5a8
1001|f|d2c4|4r2k/pbpr2pp/1pN2n2/1P6/2N5/B1P3bP/P1K3B1/R6R b - -|e8e2 c2b3 e2g2
1001|vPr|a2a4|8/8/8/6b1/PR6/6pk/8/6K1 b - -|g5e3 g1f1 g3g2 f1e2 g2g1q
1001|v|e5f6|3R4/pp3pk1/4pqpp/8/8/2P2QPP/Pr3PK1/8 w - -|d8g8 g7g8 f3f6
1002|M|f3e5|rn1qkbr1/pp3p2/8/3PNp1p/2B5/2N5/PP3P2/R1BQ1R1K b q -|d8h4
1002|c|f4f3|5q1k/p5p1/2Q4p/3p4/8/1P3r2/P4P2/4R1K1 w - -|e1e8 f3f2 e8f8
1003|MW|c4d5|6k1/ppp4p/2n3p1/3b2q1/3PR3/2P3rP/PP3QP1/6K1 w - -|e4e8 g8g7 f2f8
1003|P1|g6g7|8/pp4K1/2p5/2P5/1P3p2/P3k2P/6P1/8 b - -|e3f2 h3h4 f2g2 h4h5 f4f3 h5h6 f3f2 h6h7 f2f1q
1003|d|e4f2|2r2k1r/4bpp1/7p/4p2b/Q7/2Pq1P2/PP1PnNPP/RNB2R1K b - -|e2g3 h2g3 d3f1
1003|e|b1b7|5k2/1R6/4ppPp/3p4/K1bRpP2/2P1P2P/4r3/8 b - -|e2a2 a4b4 a2b2 b4c5 b2b7
1003|g|c1d2|rnbqk2r/pp4pp/5pn1/3Bp2Q/1b6/2N5/PPPB1PPP/R3K1NR b KQkq -|b4c3 d2c3 d8d5
1004|D5|b3d4|8/8/1KP1k1p1/4p3/3n1p2/8/6P1/8 w - -|c6c7 e6d7 b6b7
1005|M3|c6c7|8/2P4p/6p1/4P3/1P4r1/8/5k2/2R4K b - -|g4h4
1005|gd|e1e2|rn3rk1/5pp1/p1p1q2p/1ppnP3/8/P1NP1N1P/RPP1RPP1/3Q2K1 b - -|d5c3 b2c3 e6a2
1005|iv3|e6f5|8/8/3R2p1/pp2Pk2/5P2/4K3/8/6r1 w - -|d6f6 f5g4 f6g6
1006|MP|f6c3|2r2k2/2P2pp1/1p2b3/5n2/8/2q3Pp/P6P/R2Q1RK1 w - -|d1d8 c8d8 c7d8q
1006|p|e6g5|r2q1rk1/pb1pppbp/1p4pn/1Pp3n1/2B1PP2/P1PP4/6PP/RNBQ1RK1 w - -|f4g5 h6f5 e4f5
1006||c1b2|r7/5ppp/4pk2/1p6/2b5/2P5/1K1R1PPP/7R b - -|a8a2 b2c1 a2a1
1006||f6g4|r5k1/p5p1/1b5Q/8/6n1/5q2/P5RP/R6K w - -|h6e6 g8h7 e6g4 f3g4 g2g4
1007|h|c6e5|r3kb1r/1ppqppp1/p4n1p/3Pn3/2p3b1/2N1PNP1/PP3PBP/R1BQ1RK1 w kq -|f3e5 g4d1 e5d7
1007||b8d7|r2qk2r/pppnbppp/4b3/3np3/2B5/3P1Q1P/PPP1NPP1/RNB1K2R w KQkq -|c4d5 e6d5 f3d5
1008|f|e5d3|5rk1/p5p1/1p5p/2p5/3p1q2/3n1P2/PP1N1P1P/3Q2RK w - -|d1b3 g8h7 b3d3
1008|gd|d7d6|6k1/p3bp1p/1p1q1np1/2p1Q1N1/2P4P/P1B5/1P6/2K5 w - -|e5d6 e7d6 c3f6
1009|3|g6g5|3R4/8/8/6k1/3p2r1/1K1P4/8/8 w - -|d8g8 g5f4 g8g4 f4g4 b3c4
1009|M|c7e6|6k1/pp3p2/2pqn1pQ/6N1/8/6PP/5P1K/8 w - -|h6h7 g8f8 h7f7
1009|gd|g3e4|2kr1r2/pp2b2p/1q1p1np1/2pPp1B1/4N3/5Q2/PPP2PPP/1K1R3R b - -|f6e4 f3e4 e7g5
1010|M|b7c8|2kr3r/p1p1qppp/1p2p3/1QNp4/1PnP4/2P1P1P1/P4PP1/2KR3R w - -|b5a6 c8b8 a6b7
1010|d|c2b2|r3k3/1p3p1p/1q1pb1r1/8/pn2P1pB/8/PQ1N1PPP/R3KB1R b KQq -|b4d3 f1d3 b6b2
1010|f|d2c4|8/5R2/3p4/2p5/2n4k/8/4K3/8 w - -|f7f4 h4g3 f4c4
1011|ME|f2a7|5rk1/Bp1b2p1/2p3B1/7R/2P3n1/8/PP4PP/7K b - -|f8f1 a7g1 g4f2
1011|MsL|b7c6|5rk1/p5pp/2Q1b3/3n4/2BP4/2B2rP1/PP5P/7K b - -|f3f1 c4f1 f8f1 h1g2 d5e3
1011|c|g4h5|6r1/2q2p1k/p1p1pBp1/2PpP1QP/P7/1r6/4NP1P/4R1K1 b - -|g6h5 g5g8 h7g8
1012|4|b2c2|8/6p1/7p/5B2/3k4/5bP1/2K4P/8 b - -|f3e4 f5e4 d4e4 c2d2 e4f3 d2e1 f3g2
1012|Mks|e8g8|r5rk/pp4bp/1q2pp2/3p1p2/3Pb2N/BPP1N1QP/P6P/R5K1 w - -|h4g6 h7g6 g3h4 g7h6 h4h6
1012|MxC3|d8c8|1Rr3k1/p1r2ppp/4p3/8/P1p5/2K5/5PPP/3R4 w - -|d1d8 c8d8 b8d8
1012|q1|c5d5|8/p1p5/3p2Kp/3k4/P5P1/8/8/8 w - -|g6h6 d5d4 g4g5 c7c5 g5g6
1014|D3|g1h2|1k2r3/1pp5/7p/1P6/P3pR2/R6P/6PK/3r4 b - -|e4e3 a3e3 e8e3 f4f8 b8a7
1014|Pq1|b4b5|8/1p6/7p/1P6/6Pk/3K3P/8/8 b - -|h4h3 d3d4 h3g4 d4c5 h6h5 c5b6 h5h4 b6b7 h4h3 b5b6 h3h2 b7c7 h2h1q
1014|if|f6d5|r1bqkb1r/pp2pppp/2n5/1B1n4/Q7/8/PPP2PPP/RNB1K1NR w KQkq -|b5c6 b7c6 a4c6 c8d7 c6d5
1015|5|e3d4|8/7p/p7/1p1p1N2/1P1K4/Pk6/8/8 b - -|b3a3 f5e3 a3b4
1015|5|f3f4|8/2p5/1p3k2/3p2N1/3P1P1p/2n5/5KPP/8 b - -|c3e4 f2e2 e4g5
1015|MvU|g8h8|3rr2k/pp4p1/2b1p1P1/4Pp2/5Q2/2Pq1PP1/PP3RK1/8 w - -|f4h4 h8g8 h4h7 g8f8 h7h8 f8e7 h8g7
1015|gm|b5a4|r7/5pkp/6p1/4p3/BQ1pP3/P1q3PP/5R1K/8 b - -|c3b4 a3b4 a8a4
1016|M|f6e5|rn1qkbnr/1b1pp1p1/p1p4p/1p2p3/2PPPB1P/8/PP3PP1/RN1QKB1R w KQkq -|d1h5 g7g6 h5g6
1016|Pq1|b7a6|8/8/K1p5/5p2/1P6/P3Pk2/8/8 b - -|f3e3 a6b6 f5f4 b6c6 f4f3 b4b5 f3f2 b5b6 f2f1q
1016|Pq1|d3c3|8/8/1p5p/8/6PK/P1k5/8/8 w - -|h4h5 b6b5 h5h6 c3b2 g4g5 b2a3 g5g6 b5b4 g6g7 b4b3 g7g8q
1017|P6|a7a2|8/6pp/3P1pk1/4p3/4P3/5P1P/Qpq3PK/8 b - -|b2b1q a2c2 b1c2
1017|f7|f7e6|4r3/7p/4k1p1/3r4/P1Qpp3/8/2P3PP/6K1 w - -|c4c6 d5d6 c6e8
1018|fs|f6d4|k3r3/1pQ2p2/p3r3/7p/3q1Pp1/BP2n3/P5PP/2R1R1K1 w - -|c7c8 e8c8 c1c8 a8a7 a3c5 d4c5 c8c5
1019|MR|e2f4|r6k/p5qp/3p1N2/1pp1p2Q/4Pn2/7R/PP3PPP/5K2 w - -|h5h7 g7h7 h3h7
1019|Mas|d1e1|1q1r4/1p4kr/p2p1pp1/3Npb2/1PP5/P3PPp1/4B1P1/2R1QRK1 b - -|h7h1 g1h1 d8h8 h1g1 h8h1 g1h1 b8h8 h1g1 h8h2
1019|Mas|g1f1|7r/pp2kpp1/3qp1p1/1B1p3r/8/1P3N2/P3QPP1/2RR1K2 b - -|h5h1 f3g1 h1g1 f1g1 d6h2 g1f1 h2h1
1019|M|d4e6|k5r1/pp6/4N2p/3p3P/6r1/1P6/P7/2R1R2K b - -|g4h4
1019|q1|d5c6|8/8/1pK3k1/pP2p1P1/4P3/8/8/8 b - -|a5a4 c6b6 a4a3 b6c7 a3a2
1020|ME|f8g8|rn1q2rk/1bpp2bp/p2P1ppN/np6/4P2B/1BP5/PP3PPP/RN3RK1 w - -|h6f7
1020|M|c2c1|4b1rk/2q3p1/p3p2p/1p1pP3/1P1PpP2/P3P1QR/7P/2r3RK w - -|h3h6 g7h6 g3g8
1020|Pq1|b5c5|8/p7/1p2pK2/2kp4/5P2/4P3/8/8 w - -|f6e6 b6b5 f4f5 b5b4 f5f6 b4b3 f6f7 b3b2 f7f8q
1020|d|g8h8|2q2r1k/p3bppb/r3P2p/2pB4/2Q5/6P1/1P1N1P1P/2B1R1K1 w - -|e6f7 a6d6 e1e7
1021|f|f3g3|r4rk1/2p2pp1/p1N4p/6q1/5n2/2PP2Qb/PBP2PPP/R4RK1 b - -|f4e2 g1h1 e2g3
1022|Ms|d2e3|8/8/5p1k/6p1/p6r/2P1QBqP/PP4P1/6RK b - -|h4h3 g2h3 g3h3
1022|M|d3a6|2q5/1p3pk1/B4b2/Q1BPp2p/4P3/1N5b/5P2/R5K1 b - -|c8g4 g1h2 g4g2
1022|Pq1|f5g5|8/8/8/3kp1K1/6P1/8/8/8 b - -|e5e4 g5f4 d5d4 g4g5 e4e3 f4f3 d4d3 g5g6 e3e2 f3f2 d3d2 g6g7 e2e1q
1023|Pq6|d5a5|8/8/1K6/Q5pk/P7/8/8/4q3 b - -|e1a5 b6a5 g5g4 a5a6 g4g3 a4a5 g3g2 a6b7 g2g1q
1023|dP4|h5d1|8/6k1/4p3/b1PpP3/bp1PpB2/4P2P/8/3BK3 b - -|b4b3 e1f2 b3b2 d1a4 b2b1q
1023|e|f8d8|rnbr2k1/pppn2p1/3qppN1/3p3Q/3P1P2/2P5/PP1N1PPP/R3K2R w KQ -|h5h8 g8f7 h8d8
1023|f|a7a8|Rr3k2/5ppp/1rppq3/4p1B1/4P3/1PQ2P2/1K4PP/R7 b - -|b6b3 b2c2 b3c3
1024|MsC|d7d2|3r2k1/6pp/pb6/1p6/8/1PP2Q2/P2q2PP/5R1K w - -|f3f7 g8h8 f7f8 d8f8 f1f8
1024|c|g8f6|r1b1kb1r/pp3ppp/2q2n2/4p3/P7/2P5/1P3PPP/RNBQKB1R w KQkq -|f1b5 c8d7 b5c6
1024|dc|d6d5|4r3/b1p1r1pk/pp3pnp/P2p3q/1PPPN2P/3Q2P1/1B2R3/4R2K w - -|e4f6 g7f6 e2e7 e8e7 e1e7
1025|M2|h8g8|r3rnk1/ppp2Nbp/2b2qp1/P1P5/5n2/1Q3N1P/1P3PP1/R3R2K w - -|f7h6 g8h8 b3g8
1025|MB|f2f3|2r1k3/3n1p1n/p2bp1p1/B1q3Pp/Q1pNb3/4PP1P/P2PB3/2KR2R1 b - -|c5a3 a4a3 d6a3
1025|M|c7e5|2r2rk1/5pbp/8/p3qQ2/5N1p/4p3/1PB1R1PP/2K5 w - -|f5h7
1025|M|h3f3|8/1k6/2p5/2Pp4/1p1Bp1K1/1P1nPr2/R4P1r/R7 w - -|a2a7 b7c8 a7a8 c8d7 a1a7 d7e6 a8e8
1025|f5|b6a5|8/5ppp/3p4/kPn1p3/2P1P3/2KP1P2/1P3P1P/8 w - -|b2b4 a5b6 b4c5
1025|i|d5b6|r2qkb1r/1p1b1ppp/pNpp4/8/3QP3/4B3/PPP2PPP/R3K2R b KQkq -|c6c5 d4c3 d8b6
1026|MA|g6d3|8/8/3b3P/pBkr4/P4P2/1P1Qn1PK/8/8 b - -|d5h5
1026|MB|f7f6|r3r1kb/1bq1n2p/pp2pppB/2p3Q1/P3P1PP/1BP2N2/1P3P2/R3R1K1 w - -|b3e6
1026|McE|e3d4|r1br2k1/2q1bppp/p3p3/1pnpP1P1/3B1P1P/P2B4/1PPQ4/1NKR3R b - -|c5b3
1026|P5|g6f4|8/p5k1/1pK1P3/8/5n2/1Nn5/8/8 w - -|e6e7 f4d5 e7e8q
1026|zq1|d6e5|8/1p6/1p6/1Pp1k3/P1P1Pp2/8/4K3/8 w - -|e2f3 e5d4 f3f4 d4c4 e4e5 c4b3 e5e6 c5c4 e6e7
1027|Mr|b7c8|2kr2qr/8/2bBp3/3p4/P2P2p1/2P2P2/6K1/1Q6 w - -|b1b8 c8d7 b8c7 d7e8 c7e7
1027|M|a3c3|1k1r4/1pp3R1/p1n5/3p1p2/5Qb1/2qPPN2/2P3B1/1K6 w - -|f4c7 b8a7 c7b7
1027||d3f2|2r4k/1p2Q1pp/p4p2/4pN2/3pP3/1P3P2/P1q2n1P/5R1K w - -|f1f2 c2c1 h1g2
1028|MsC|c3e3|r4r1k/p5p1/2p1Q2p/8/1P6/P3R3/3q1PPP/4R1K1 b - -|d2f2 g1h1 f2f1 e1f1 f8f1
1028|e7|h3g4|1k1r4/pp3p2/2p1p3/2P1P3/2P2QK1/P5P1/4P3/7r b - -|d8g8 g4f3 h1f1 f3e4 f1f4
1028|f|f8a8|r5k1/6pp/6p1/1q6/1nN1P3/1PK2P2/5P2/R7 w - -|a1a8 g8f7 c4d6 f7e7 d6b5
1030|1|b6b5|8/8/p1K5/1p6/1P3k2/8/8/8 w - -|c6b6 a6a5 b6a5
1030|Ma|a8f8|5rk1/4r1p1/3pP3/pp1P3Q/2p1P2K/4q3/8/5R2 w - -|f1f8 g8f8 h5h8
1030|P1|e5f5|8/8/8/P2P1KPp/1p6/2k5/8/8 b - -|b4b3 d5d6 b3b2 f5f6 b2b1q
1031|MA|a8d8|3r1rk1/1p3pp1/1p6/3N2p1/3qp2n/1B6/PPP4R/1K5R w - -|d5e7 g8h7 h2h4 g5h4 h1h4
1031|MsB|f3d5|2r2rk1/p4npp/3bR3/3B4/8/2Pb3N/PP1N1PPP/2KR4 b - -|c8c3 b2c3 d6a3
1031|MsC|d8d3|r5k1/ppp3pp/1bn5/4p2Q/8/N1Pq3P/PP4P1/5R1K w - -|h5f7 g8h8 f7f8 a8f8 f1f8
1031|c|d8d7|1r2kb1r/p2q1ppp/1p2p3/2pn4/Q2P4/4PP2/PP3P1P/RN2KB1R w KQk -|f1b5 d7b5 a4b5
1031|ef|a8b8|1r5r/p3p1k1/3p1pp1/2p1q3/7P/8/PP3PQ1/K5RR w - -|g2g6 g7f8 g6g7 f8e8 g7h8 e8d7 h8b8
1032|Mks|f6g7|r1bq1rk1/1p1n1pb1/p3p1Np/8/3PQ3/3B4/PPP2PPP/2KRR3 w - -|g6e7 d8e7 e4h7
1032|q3|a3c3|2r5/2P2K2/1k6/7p/8/2R5/8/8 b - -|c8c7 c3c7 b6c7 f7f6 h5h4 f6f5 h4h3 f5e4 h3h2
1033|1|a2a4|8/8/2p5/2P2p2/P2P4/2k2K2/8/8 b - -|c3d4 a4a5 d4c5 a5a6 c5b6
1033|Mc|f1f2|2r3k1/1p4pp/p2Bp3/3pn3/P2b4/1P5Q/5RPP/6K1 b - -|c8c1
1034|M|a6c5|R7/p4pkp/5p2/2N5/1N6/P5bP/r5P1/6K1 b - -|a2a1
1035|McE|e6c4|3rkb1r/1p1nppp1/2p4p/p4q2/1nbPN3/5BB1/PPP1QP1P/1KNR2R1 w k -|e4d6
1035|MxC|f5d5|3r4/p5pk/1p2Q2p/2pR4/q7/8/PP3PPP/3R2K1 b - -|a4d1 d5d1 d8d1 e6e1 d1e1
1035|M|f7e6|4rr2/p3p3/2p1p2k/3p1QpP/3P2P1/2P5/Pq6/5RK1 w - -|f5g6
1036|MPr|c7c8q|2Q5/4p3/N7/8/8/P5p1/5k1p/7K b - -|g3g2 h1h2 g2g1q h2h3 g1g3
1036|Mds|c6a4|1n1q1r1k/2pp2pp/8/2P1Pp1P/b1BB1N2/4PP1R/3K2P1/3n4 w - -|f4g6 h7g6 h5g6 d8h4 h3h4
1038|MU|c6d5|r6r/5ppp/R3p3/1pNkP3/2pP4/8/2n2PPP/1R4K1 w - -|a6d6
1038|M|d7d6|3r2nr/p6k/b1pqp1pb/1p2Q1Bp/7P/1BP2R2/PP3PP1/4K3 w - -|f3f7 h6g7 e5g7
1038|c|g7f8|5k2/pp3p1p/3r1pn1/8/8/1PB1R2P/1P3PPK/8 w - -|c3b4 f8g7 b4d6
1039|2f|f6e5|r1bq1rk1/1p1nb1p1/p3p2p/3pp3/5B1N/2PB4/PPQ2PPP/R4RK1 w - -|d3h7 g8h8 h4g6 h8h7 g6f8
1039|M6|g5f6|6k1/8/2pQ1K2/2PpPP2/4pP2/6q1/P7/8 b - -|g3g7 f6e6 g7f7
1039|M|f1e3|1k2r2r/pp2qpbp/6p1/8/2Q5/1P2N3/P1PB2PP/2KR3R b - -|e7a3 c1b1 a3b2
1039|af|c1d1|3rkb1r/1p3ppp/p7/2p1P3/5Bn1/4PN2/nPP2PPP/3RKB1R b Kk -|d8d1 e1d1 g4f2 d1e2 f2h1
1039|e|a2e2|1r6/1b3pkp/p3r1p1/3pP1Q1/2p5/7R/4qPPP/5RK1 w - -|g5h6 g7g8 h6h7 g8f8 h7h8 f8e7 h8b8
1040|MW7|d5e4|2r1r3/8/8/4p3/3pk3/1Q6/P1p3PP/6K1 w - -|b3f3
1040|f|e6d6|5r1k/r5p1/p2Q3b/1p6/8/PBP4P/6P1/6K1 b - -|h6e3 g1h2 e3f4 d6f4 f8f4
1041|M2|g1g2|r5k1/ppp2pq1/3p1pn1/2P1p3/2B1P3/2PP1N2/P4PKP/R2Q1R2 b - -|g6f4 g2h1 g7g2
1041|MPr7|b2b1q|7k/p4K1P/4p1P1/8/r3p3/8/5P2/1q6 w - -|g6g7 h8h7 g7g8q h7h6 g8g6
1041|M|h5d1|r2qkb1r/ppp1pppp/5n2/1P2N3/P1B5/B1N4P/2PP1PP1/R2b1RK1 w kq -|c4f7
1041|x3|a6a7|3r2k1/r2P3p/6p1/pp3p2/3R4/8/P1R2PPP/6K1 w - -|c2c8 a7d7 c8d8 d7d8 d4d8
1042|MC|d4c3|6k1/1p1q1ppb/p6p/2p1Q3/7P/2pP4/PP3PP1/1B4K1 w - -|e5b8 d7c8 b8c8
1042|MO|c3d1|3r2k1/1p3ppp/p1n5/2n1p3/4P1PP/Pb3P2/1B3Q2/2KN1B1R b - -|d8d1
1042|MPC|c6d4|5rk1/p4ppp/8/3p4/3N1Q2/P2q1P2/4p1PP/2R4K b - -|d3d1 c1d1 e2d1q
1042|MPr6|c7c8q|2Q5/8/8/8/PP6/6p1/5k1p/7K b - -|g3g2 h1h2 g2g1q h2h3 g1g3
1042|McE|c8b7|r2qkbnr/1b1npppp/pp6/8/3PNB2/8/PP2QPPP/R3KBNR w KQkq -|e4d6
1042|McE|d8g8|k5r1/pp5p/2pbN3/3p3P/4nP2/7q/PPP5/2KR2R1 w - -|g1g8 d6b8 e6c7
1042|M|e1g1|5rk1/2pb1pB1/Q5pp/3N4/P1B4P/8/1r3qP1/R5RK b - -|f2h4
1042|f|f7g6|r4rk1/pp2q1p1/2nbp1pp/3p4/2PP1N2/4B3/PP3QPP/R4RK1 w - -|f4g6 f8f2 g6e7
1042|hD|e5e6|8/8/4PK2/5p2/2p2P2/P1N5/1k4b1/8 b - -|b2c3 e6e7 g2c6
1043|ME|f7f6|r1bq1rnk/ppp3bn/4pp1p/3pN1p1/3P4/1QPBP2P/PP1N1PPB/2R2RK1 w - -|e5g6
1043|M|e6d8|3n1k2/4r2R/2p2rpP/p1q3p1/1p2P1P1/1Q6/PPP2P2/1K6 w - -|h7h8
1043|d|e1e4|r2qr1k1/1pp2ppp/p1nb4/3Q4/1PN1R3/2P2N2/P2P1PPP/R1B3K1 b - -|d6h2 g1h2 d8d5
1044|1|d4d3|8/7p/1p5P/p4p2/P7/1P1k1K2/1P6/8 w - -|f3f4 d3c2 f4f5 c2b2 f5f6 b2b3 f6g7 b3a4 g7h7
1044|M|g2h2|5r2/7k/2qpR1R1/pp5p/3Q3P/1P4P1/2P2n1K/8 b - -|c6h1
1045|g|c4d5|r5r1/1p1qk3/n2p1n2/p2PpQNp/8/P6P/1PB2PP1/R3R1K1 b - -|d7f5 c2f5 g8g5
1046|Mas|c1f4|r6r/1pp1kpp1/p1p4q/2b1P3/4PB2/6P1/PPP3PN/R2QRN1K b - -|h6h2 f1h2 h8h2 h1h2 a8h8 f4h6 h8h6 d1h5 h6h5
1047|MR|b8f8|5r1k/5R2/4pNnp/5p2/8/6P1/3K4/8 w - -|f7h7
1047|M|c5b5|r1b1k2r/p3nppp/2n1p3/1Q1p4/8/2P2N2/PPq1PPPP/RN2KB1R b KQkq -|c2c1
1048|ML|c5b6|4k2r/2p2ppp/pPpb1q2/3p4/Q2Pp1n1/4P3/PP1N1PPP/R1B1K2R b KQk -|f6f2 e1d1 g4e3
1048|d|a8e8|4r1k1/1p4qp/2pp2p1/p7/2P1B2Q/P5P1/3n1P1P/4R1K1 w - -|e4d5 c6d5 e1e8
1048|f|e3h3|3nr1k1/1p3pp1/3P4/2P1P1P1/1P2R3/1B5Q/1q5P/6K1 b - -|b2b1 g1f2 b1e4
1048|v3|g6g5|8/8/7k/6pp/5R1P/5P2/5K2/7r w - -|f4f6 h6g7 h4g5
1048||a8b8|1r3k2/pb1R1ppn/2p4p/1p3P2/4p1nP/1BP5/P1P5/4R2K w - -|d7f7 f8e8 e1e4
1049|MW|c6c7|r1r5/ppk5/4Q1p1/3pP3/3P4/2PB3P/qP4P1/6K1 w - -|e6d6
1049|Md|f3g1|2k5/pp2Q2p/1qb1p3/3pP3/8/2N5/PPP2b1P/R1B2RNK b - -|d5d4 c3d5 c6d5 g1f3 d5f3
1049|P7|b5b4|6k1/6p1/p1R1P2p/7P/1p1P4/q1P2K2/5P2/8 w - -|c6c8 g8h7 e6e7 a3c1 e7e8q
1049|d|a3a2|4k3/1p6/4p3/2q2bQp/P7/1P4P1/KB5P/8 b - -|f5b1 a2b1 c5g5
1049|q1|e6f6|8/8/5Kp1/kp3p1p/5P1P/P5P1/8/8 b - -|a5a4 f6g6 a4a3 g6h5 b5b4 h5g6 b4b3 h4h5 b3b2
1050|M|g8h7|1r3r2/4p2k/3p1Bp1/3Pn3/q3P1P1/P4P2/1pP1Q3/1K1R2N1 w - -|e2h2 h7g8 h2h8 g8f7 h8g7 f7e8 g7e7
1050||e6b6|1r4k1/1pR2p1p/pq3p2/3R4/5Pr1/3QP3/7P/7K w - -|d5d8 b8d8 d3d8 g8g7 c7f7 g7f7 d8b6
1051|MsB|a5h5|2kr3r/pp1n1ppp/2pBpn2/7q/2BP4/2P2Q2/PP3PPP/R4RK1 w - -|f3c6 b7c6 c4a6
1052|4|b2a2|8/7p/5p2/3k4/6P1/2ppP3/K6P/4B3 b - -|d3d2 e1d2 c3d2
1052|MdsC|h4h5|5r1k/pp4pp/1qp5/7R/3r4/P6Q/1PP2PPP/R5K1 b - -|d4d1 a1d1 b6f2 g1h1 f2f1 d1f1 f8f1
1052|M|a7b8|1br3rk/1p1q1p1p/4p2p/1p1p3N/2n2Q2/8/P1P2PPP/R4RK1 w - -|f4f6 g8g7 f6g7
1052|M|b5e2|8/8/5pk1/p2p2p1/3q3p/5PP1/PP2Q1PK/1R6 b - -|h4g3 h2h1 d4h4 h1g1 h4h2 g1f1 h2h1
1053|D1|h5h4|8/8/2p5/p1p3k1/2P4p/1P4K1/P4P2/8 w - -|g3h3 g5f5 h3h4
1053|M|g1g2|6k1/Bp5p/6pQ/3bpp2/4q3/1P3P1P/P5K1/R7 b - -|e4f3 g2h2 f3g2
1054|ME|g8e7|r2qkb1r/pp1nnbpp/2pp1p2/4pN2/3PP3/P1N1B2P/1PP1BPP1/R2QR1K1 w kq -|f5d6
1054|Mks|b2c3|Qbk1r3/1pq4p/2p3p1/P1Npn1Bn/8/2P4P/2B2PP1/R4RK1 b - -|e5f3 g2f3 c7h2
1054|M|d7c8|r1k2b1r/pp3p1p/2p2Qn1/8/5q2/2N5/PPP2BPP/3R2K1 w - -|f6d8
1054|M|g8h8|rn1q1r1k/p3b1p1/bp2p3/2ppP1P1/5B2/2P1P3/PP3PP1/R2QK3 w Q -|d1h5 h8g8 g5g6 f8f5 h5h7 g8f8 h7h8
1054|vaf|h7h5|4rk2/3Q1p2/5r2/2p1b2p/8/1P1P4/2K3R1/8 w - -|g2g8 f8g8 d7e8 g8g7 e8e5
1055|M6|h6h5|8/7p/3Q4/6pk/8/4q2P/6PK/8 w - -|g2g4 h5h4 d6h6
1055||e3e2|r6k/1p4pp/1p2q3/8/5R2/2P2Q1P/PP2p1P1/6K1 w - -|f4f8 a8f8 f3f8 e6g8 f8g8 h8g8 g1f2 e2e1r f2e1
1058|MU3|f2f3|4r3/1pp5/p7/7k/1P1p2rP/P2P1P1K/4P3/4RR2 b - -|g4h4 h3g2 e8g8 g2f2 h4h2
1058|M|f5g4|r1br2k1/p1q1bp2/2p1p2B/1p1nP2Q/6p1/8/PPP2PPP/R5K1 w - -|h5g4 e7g5 g4g5 g8h7 g5g7
1059|MW|f5h4|3r1qr1/bppk3p/p3pp2/P2p4/1P1P3n/1NP4Q/5PPP/R3R1K1 w - -|h3e6
1059|afr|c2d1|8/5pkp/p1p3p1/1p6/2Pnr1P1/1P5P/P2R4/3KR3 b - -|e4e1 d1e1 d4f3 e1e2 f3d2
1059|df|d3e3|4r3/p5bp/1p3kp1/2p5/P2p1P1P/1P2R1PB/2PR1K2/8 b - -|d4e3 f2e2 e3d2
1059|if|f1g2|2r1r1k1/pp5p/5pp1/2n2b2/2P5/1PB3P1/P4KBP/2R4R b - -|c5d3 f2g1 d3c1
1059|z1|f4e5|8/8/p4k2/P1p1Pp1p/2P5/4K1P1/6P1/8 b - -|f6e5 e3d3 f5f4 g3f4 e5f4
1059|zPr4|d5g8|5kb1/7K/5PP1/8/8/8/8/8 w - -|h7h8 g8e6 g6g7 f8f7 g7g8q
1060|3|g6g5|8/8/PR6/6pk/8/2P5/KP3rr1/8 w - -|a6a7 f2f8 b6b8
1060|D3|f8f5|8/1pp3k1/p2p2p1/3P1rP1/2P5/8/PP1K4/5R2 w - -|f1f5 g6f5 d2e3
1061|2f3|g5f5|8/p5p1/4r1k1/1p3r2/4p1PK/8/PP6/5R2 w - -|g4f5 g6f7 f5e6
1061|ML|b5a4|r1b1kb1r/p1qn1ppp/3p1n2/4p1N1/p3P3/1QP5/PP3PPP/R1B1KB1R w KQkq -|b3f7 e8d8 g5e6
1061|z1|d5e6|8/8/4k3/4p1p1/6P1/4KP2/8/8 w - -|e3e4 e6d6 e4f5
1062|MB|e4e5|5bk1/2p1q1pp/6n1/Q3Pp2/8/2P3Pb/PP2P2P/R5KB b - -|e7c5 a5c5 f8c5 e2e3 c5e3
1062|MR|g7f8|4Nbk1/3R4/4p1p1/8/1p2KPP1/2r5/8/8 w - -|e8f6 g8h8 d7h7
1062|Ms|f5e4|r2qkb1r/pbppn3/1pn1p3/4P2p/2PPp2p/P4QP1/1P2BP1P/R1B1K2R w KQkq -|f3h5 h8h5 e2h5 e7g6 h5g6 e8e7 c1g5
1062|M|c1e3|8/8/8/8/8/4Bkp1/4Rb2/3R1K2 b - -|g3g2
1062|Pq1|c7b6|8/8/pK2p1p1/P2pP1Pp/2k4P/2P5/8/8 b - -|c4c3 b6a6 d5d4 a6b5 d4d3 a5a6 d3d2 a6a7 d2d1q
1062|ePq7|d6d5|6R1/8/8/3k3K/p2q1P2/6PP/8/8 w - -|g8d8 d5c4 d8d4 c4d4 f4f5 a4a3 f5f6 a3a2 f6f7 a2a1q f7f8q
1062|i3|a6a7|7k/P5R1/5K2/5P2/8/8/8/r7 b - -|a1a6 f6f7 a6a7
1062|q3|g5h5|8/6p1/7p/5k1r/1R6/pPp5/P1P5/5K2 w - -|b4b5 f5g6 b5h5 g6h5 b3b4 h5g4 b4b5 g4f5 b5b6
1063|f|d2f3|r2qkbnr/pp3ppp/2n1p3/1B1pP3/3P4/5N1P/PP3PP1/R1BQK2R b KQkq -|d8a5 c1d2 a5b5
1063|p|d4c6|r1bqk1nr/pp1p1ppp/2n1p3/8/4P3/P1B5/1PP2PPP/R2QKB1R w KQkq -|c3g7 d8g5 g7h8
1064|P|d8d5|7k/1P4p1/5p1p/p2r4/1q1P4/5NPP/6P1/4R1K1 w - -|e1e8 h8h7 b7b8q b4b8 e8b8
1065|hr|b2c3|1k1r3r/pp2qppp/2p5/3B4/6Q1/P1P2P2/6PP/R1BK3R b - -|d8d5 d1c2 e7e2 c2b1 d5b5
1066|3|f7g7|r7/1pk3r1/2p5/2Pp3P/p2P1p2/5P2/5K2/6R1 w - -|g1g7 c7b8 g7g8 b8a7 g8a8 a7a8 h5h6 a8a7 h6h7
1066|e3|a4a5|8/p5k1/6p1/P1p5/2P5/4PR2/3r1P1r/R4K2 b - -|h2h1 f1g2 h1a1
1066|e7|g7f7|8/q4k2/p7/1p1r3R/6R1/P6P/1r3PP1/6K1 w - -|h5h7 f7f6 h7a7
1066|h|d7f6|4rrk1/1p3p1p/p2qbnpP/3p2N1/3P4/3B1Q2/PP4P1/2KR3R w - -|f3f6 d6f4 f6f4
1066|h|f6h5|R7/8/8/3Pp1pN/4Pn2/6k1/PP3r2/6K1 b - -|f4h5 a8a3 f2f3 a3f3 g3f3
1066|i|f5e5|8/8/p6b/1p2k3/2p5/P1P3PP/1P1r1P2/1R2K3 w - -|f2f4 e5e6 e1d2
1067|MfsC|c2c6|5rk1/5qpp/1pQ5/1p6/1P1P4/4P3/1B4PP/2R3K1 b - -|f7f2 g1h1 f2f1 c1f1 f8f1
1067|cPqD7|f8f7|8/2pK1Q1k/p1p5/2Pp2r1/8/8/8/8 b - -|g5g7 f7g7 h7g7 d7c7 d5d4 c7c6 d4d3 c6b7 d3d2 c5c6 d2d1q
1067|d6|b2b3|6k1/p4p1p/1q2p1p1/2p1P3/5P2/1PPQ2P1/P5P1/6K1 b - -|c5c4 d3d4 b6d4 c3d4 c4c3
1068|P1|h3h4|8/8/8/6p1/7P/1K3Pk1/6P1/8 b - -|g5h4 b3c4 g3g2 f3f4 h4h3 f4f5 h3h2 f5f6 h2h1q
1068|g|e5f3|rn3rk1/pp3pbp/2p3p1/3b1qB1/3P4/2P2N2/PP2BPPP/R2Q1RK1 b - -|d5f3 e2f3 f5g5
1068|p|f1e1|r2qkb1r/p4pp1/n1p1p2p/1p1nP3/1P1P4/PB1b1N2/3N1PPP/R1BQR1K1 b kq -|d5c3 e1e3 c3d1
1068||e1e2|1rr3k1/5p1p/4p1pQ/pb1pP3/3R1P2/1P2P2R/1KB1q1PP/8 w - -|h6h7 g8f8 h7h8 f8e7 h8f6 e7e8 h3h8
1069|f|h7h5|3r2k1/p7/1q4p1/3p1r1p/4p1N1/3b3P/PP1Q1PP1/3RR1K1 w - -|g4h6 g8h7 h6f5
1069|p|a7a6|r2q1rk1/3pbppp/pp3n2/2pP4/5Q2/1BN1P3/PP2KPPP/R6R w - -|d5d6 e7d6 f4d6
1070|M|c7c6|7k/8/2R3R1/3p1n2/1r5P/7K/6P1/8 b - -|b4h4
1070|M|f7e6|rn1qk2r/1b4p1/p1pbpn1p/4N3/3P1P2/2N3P1/PPQ4P/R1B1K2R w KQkq -|c2g6 e8f8 g6f7
1070|zD1|f5g4|8/8/6k1/8/pp4pK/8/P1P5/8 w - -|h4g4 g6f6 g4f4 f6e6 f4e4 e6d6 e4d4
1071|D|e4d3|r5k1/ppp1n1p1/4p3/4P1Q1/3P2P1/2Pq2K1/PP3R1P/8 w - -|f2f3 d3g6 g5e7
1071|MH|b8c7|6r1/ppk2p2/2rNbB2/4P3/8/P3K3/1RP4P/8 w - -|b2b7
1071|MP|a8d8|3r3k/ppP3bp/6p1/4pp2/1P2P3/5R2/P5PP/2q2b1K w - -|c7d8q g7f8 d8f8
1071|MvasU|e2c4|r1b1q2r/pp4k1/2p2bp1/5p2/2QNpP2/P1N1P1p1/BPP3P1/3RR1K1 b - -|h8h1 g1h1 e8h8 h1g1 h8h2 g1f1 h2h1 f1e2 h1g2
1071|fr7|b4a4|6k1/p4R2/6p1/7p/q7/6P1/7P/5RK1 w - -|f7f8 g8g7 f1f7 g7h6 f8h8 h6g5 h2h4 g5g4 f7f4 a4f4 g3f4
1071|v|b6b5|1r4k1/4ppbp/6p1/1q1Pp3/4P3/1QR4P/1P3PP1/6K1 w - -|c3c8 b8c8 b3b5 c8c1 g1h2
1071|z1|h5g4|8/8/p5p1/1p2k3/1P3ppP/P2K1P2/8/8 w - -|f3g4 e5d5 h4h5 g6h5 g4h5
1072|vd|c8e6|rn2kb1r/ppp2qpp/3pb3/3N4/2BPp3/8/PPP2PPP/R1BQK2R w KQkq -|d5c7 f7c7 c4e6
1073|3|f7f6|8/p7/1p2pR2/4P1k1/r7/8/5KPP/8 b - -|a4f4 f6f4 g5f4
1073|MH|c3e3|8/pb5p/4rpk1/3p1RpN/3P2P1/4r3/P6P/5RK1 w - -|f5f6 e6f6 f1f6
1073|P1|g4h4|8/p7/1p3pKp/7P/7k/8/8/8 w - -|g6h6 f6f5 h6g6 f5f4 h5h6 f4f3 h6h7 f3f2 h7h8q
1073|Pq3|e3e2|8/4R3/8/7p/P7/8/r3p1k1/4K3 w - -|e7e2 a2e2 e1e2 h5h4 a4a5 h4h3 a5a6 h3h2 a6a7 h2h1q a7a8q
1073||e8c8|1Kq5/5k2/p6p/1p5P/1P6/P7/8/8 w - -|b8c8 f7f6 c8b7 f6g5 b7a6 g5h5 a6b5
1074|p|c7c6|rn2k2r/1p3ppp/2pq1p2/pQ1p1b2/3P4/2P1P3/P1P2PPP/2KR1BNR w kq -|b5b7 e8g8 b7a8
1075|Ms|c3b3|8/5rpk/7p/1p3q2/2r1p3/PQ2R3/1P3PPP/5RK1 b - -|f5f2 f1f2 c4c1 b3d1 c1d1 e3e1 d1e1 f2f1 e1f1
1075|Ms|g8a8|r6k/q4prp/3p1p2/p1p1pPbQ/1pP1P1P1/1B1P2PR/P5K1/7R w - -|h5h7 g7h7 h3h7 h8g8 h7h8 g8g7 h1h7
1075|Pq|d3c3|8/8/8/1p6/1k2p1KP/2r1P3/1P6/8 w - -|b2c3 b4c3 h4h5 b5b4 h5h6 b4b3 h6h7 b3b2 h7h8q
1075|c|e8e7|1r5r/4kppp/2nNpb2/3p4/p2q4/8/P1PNQPPP/R2R2K1 w - -|d6f5 e7f8 f5d4
1076|ML|a3a2|8/7p/1n5k/r3NpR1/1p1P3P/1Kb5/p4P2/8 w - -|e5f7
1076|Mk|f5c8|2B1k2r/2q2pp1/2p5/r2pn1Bp/P5n1/4PN2/3QNPP1/R4RK1 b k -|e5f3 g2f3 c7h2
1076|Mr|h7h6|2b3k1/6r1/1n4Rr/3pPp2/1qpP1P2/1p3B1P/1P4RK/8 w - -|g6g7 g8f8 g7g8 f8e7 g2g7 e7e6 g8e8 b4e7 g7e7
1076|g|d1c2|rnb1kb1r/3ppppp/8/qBpP4/4n3/2N1P3/PPQ2PPP/R1B1K1NR b KQkq -|e4c3 b2c3 a5b5
1076|m|g5d8|3B1r1k/ppp3pp/4b3/3P1P2/7P/bP6/P1K5/3RR3 b - -|e6f5 c2c3 f8d8
1077|1|d3c3|8/8/1p1p4/p1pP1K2/2P5/PPk5/8/8 w - -|f5e6 c3b3 e6d6
1077|3|d6d7|8/3R2p1/6P1/3K4/5Pk1/8/4r3/8 b - -|e2d2 d5e6 d2d7 e6d7 g4f4 d7e6 f4g5
1077|Pq|b1b4|8/p4p2/8/6P1/1Rk5/6K1/8/8 b - -|c4b4 g3f4 a7a5 f4f5 a5a4 f5f6 a4a3 f6f7 a3a2 g5g6 a2a1q
1077|g|d4e5|r3k2r/pp1b1ppp/2n1p3/1B1pq3/Qb6/1N6/PP3PPP/R1B2RK1 w kq -|b5c6 b7c6 a4b4
1078|Mm|g2f3|r5k1/pb3pbp/5np1/4r3/2N5/1PP2P2/P1Q2P1P/3R1RK1 b - -|e5g5 g1h1 b7f3
1078|Mv|f8e7|2RR4/4bpk1/p3pp1p/8/1p2P3/5P2/br4PP/6K1 w - -|d8g8 g7h7 g8h8 h7g6 c8g8 g6h5 g2g4 h5h4 h8h6
1078|M|f2e3|r4rk1/pb1n1pp1/1p2p2p/2P3q1/2N5/P2BP2P/1P4PB/2RQ1RK1 b - -|g5g2
1078|M|h5g6|2r5/pp6/5kP1/3P1p2/3npK2/4N3/PP3P2/R7 b - -|d4e2
1078|k|b7b5|5r1k/5p1p/4pq1P/1R3p2/8/2p1PQ2/P4PP1/6K1 b - -|c3c2 b5c5 f6a1
1078|qs1|f5e6|6k1/1p6/p2pK1P1/P1pPp3/2P5/2P5/8/8 b - -|e5e4 e6d6 e4e3 d6c5 e3e2
1078|v5|b4d5|8/7p/5pp1/2kN1n2/P3K3/8/5PPP/8 b - -|f5d6 e4f3 c5d5
1079|6|g5f4|8/8/2pq3k/5p2/1P2pp1p/4P2P/P5PK/5Q2 w - -|f1f4 d6f4 e3f4 e4e3 h2g1 e3e2 g1f2 e2e1q f2e1
1079|ME|e2b5|r1b2rk1/ppp2ppp/4p3/qQ1n4/1n1P4/2N2N2/1PPB1PPP/2KR1B1R b - -|a5a1 c3b1 b4a2
1079|MR|g8g7|r6k/ppp3qp/4bN2/5p1Q/7R/8/1P3PPP/n5K1 w - -|h5h7 g7h7 h4h7
1079|M|f4b8|1Bb2rk1/3p2pp/p1n1p3/1pq2p2/n2N4/1BP2P2/P1PQ2PP/2KR3R b - -|c5a3 c1b1 a3b2
1080|6|d6d5|8/pkp5/8/3p2P1/4Q3/1K6/3q4/8 w - -|e4b4 d2b4 b3b4
1080|Ms|d5e4|5r1k/2R3p1/5q2/4N3/1P1PQ3/r7/5PPP/5RK1 b - -|f6f2 f1f2 a3a1 e4b1 a1b1 c7c1 b1c1 f2f1 c1f1
1080|M|e8e1|6k1/ppp2ppp/2n5/3Q4/3P4/2P3qP/PP4P1/4rRK1 w - -|d5f7 g8h8 f7f8
1081|D5|f4f5|8/8/8/5P1p/2p4N/1p1k4/1K3P2/8 b - -|c4c3 b2b3 c3c2 b3b2 d3d2 h4f3 d2d1
1081|MR|g3e5|5rk1/6p1/2bN2rp/1pP1Q3/1P2P3/5n2/3R3P/3R1B1K b - -|g6g1
1081|P3|e5e4|8/5p2/1R4p1/1PK2kP1/4pr2/8/8/8 w - -|b6f6 f5g5 f6f4 g5f4 b5b6 e4e3 b6b7 e3e2 b7b8q
1081|aP|e1g1|5r1k/7p/8/8/2B5/1P1N4/P1P3p1/2K3R1 b - -|f8f1 c1d2 f1g1 c4d5 g1d1 d2d1 g2g1q
1081|m|f6d7|r1q4r/pp1n1kpp/2n1p3/2N1Qp2/4p3/2P5/P1P2PPP/R1B3K1 w - -|e5e6 f7f8 c5d7
1082|D|e6c4|8/8/1p3k2/5p2/1Pb1pP2/2K1P3/8/8 w - -|c3c4 f6e6 c4b5 e6d5 b5b6 d5c4 b4b5
1082|M|e1f2|r1b1k2r/1p2qppp/p2p1n2/8/1PPP4/1PN3N1/5KPP/RQ3B1R b kq -|f6g4 f2f3 e7e3
1082|Pq3|a2a4|8/8/1p6/p5R1/rk5P/8/8/7K w - -|g5g4 b4b5 g4a4 b5a4 h4h5 b6b5 h5h6 b5b4 h6h7 b4b3 h7h8q
1082|e|g8e7|r1k2b1r/pp2nppp/4pq2/1QPp4/1P6/P4N2/2PN1PPP/5RK1 w - -|b5e8 c8c7 e8a8
1083|5|e4d4|8/8/1p6/pK4P1/P2k1n2/1P6/8/8 w - -|b5b6 d4c3 b6a5
1083|Mks|b4a3|2r2rk1/pp3pp1/4p2p/6N1/q2PN3/b2Q4/2p2PPP/2R3K1 w - -|e4f6 g7f6 d3h7
1083|PqD1|f7f5|8/8/6p1/5p2/4kPKP/8/8/8 w - -|g4g5 e4e3 g5g6 e3f4 h4h5 f4g4 h5h6 f5f4 h6h7 f4f3 h7h8q
1083|p|g2g3|4k3/2n2p2/2Np4/1p1Pp1pp/1P2P3/1K2nPPB/7P/8 b - -|g5g4 h3g4 h5g4
1083|q3|a8a6|8/8/rk6/5R1p/2pp1P2/6P1/2PK4/8 w - -|f5f6 b6b7 f6a6 b7a6 f4f5 a6b6 f5f6 b6c6 f6f7
1084|M|g1h2|r4rk1/1p3ppp/1pp1p3/7n/3P3q/P1N2P1P/1P1QBP1K/3RR3 b - -|h4f2 h2h1 h5g3
1084|a|g4h4|5rk1/5q1p/p3pPpQ/1p3r2/2pP3R/P1P5/1P4PP/5RK1 b - -|f5f1 g1f1 f7f6 h4f4 f6f4 h6f4 f8f4
1084|x|b6d6|7r/1p2k3/p2qp1p1/3p1p2/1P3QP1/8/P4P1P/2R3K1 w - -|c1c7 d6c7 f4c7
1085|1|d5c4|8/5p2/5Pp1/1p2p1Pp/1Pk4P/2P1K3/8/8 w - -|e3e4 c4c3 e4e5 c3b4 e5d6 b4a4 d6e7 b5b4 e7f7
1085|D5|c2e3|8/8/8/5k1p/6p1/4N1P1/K7/8 b - -|f5e4 e3c4 e4f3
1085|MhL|f8f7|r1bq3k/ppp2r2/2np1nQ1/2b1p1N1/4P3/2NP4/PPP2PPP/R3K2R w KQ -|g5f7
1085|MsC|b4d4|1k1r4/pp3pp1/4p3/4P2p/3q4/8/PPQ2PPP/2R3K1 w - -|c2c7 b8a8 c7c8 d8c8 c1c8
1085|Ms|e6g8|6bk/7p/p6q/1p2p1N1/5n2/P1R3Q1/1P3KP1/3r4 w - -|g5f7 g8f7 c3c8 d1d8 c8d8 f7e8 d8e8 h6f8 e8f8
1085|M|f5g6|8/5p1p/p2Q2bk/1p4p1/8/7P/P4PPK/4q3 w - -|d6f8 h6h5 g2g4 h5h4 f8h6 g6h5 h6h5
1085|d|f5e5|6k1/1p2r1pp/p1b5/2PpR3/1P1P4/P7/4p2P/4R2K b - -|e7e5 d4e5 d5d4 h1g1 d4d3 g1f2 d3d2
1085|z1|d6e6|8/8/4k1p1/3p1pP1/2pP3P/1pP3K1/1P6/8 w - -|g3f4 e6d6 h4h5
1086|M2P|d6g6|2rrn2k/pp2Q2P/6q1/3pp1p1/8/2P1P3/PP3PP1/R3K2R w KQ -|e7f8 g6g8 h7g8q
1086|Ms|h2h3|6k1/ppp3pp/4p2r/4q3/4P2r/2N4P/PP4P1/R4RQK b - -|h4h3 g2h3 h6h3 h1g2 e5g3
1087|k|e6f7|2r2bk1/p4qpp/5p1n/2pp4/P5N1/5QBP/2P3P1/4R1K1 w - -|g4h6 g7h6 f3g4
1088|D1|c4d5|8/8/1p2k1K1/p1pPp3/4P3/1P6/1P6/8 b - -|e6d6 g6f5 b6b5
1088|M6|f6d8|3Q4/7k/2pp4/4pp1p/4P3/P1q1P3/6PP/6K1 b - -|c3e1
1088|v|b8b6|2r3k1/5p2/1q4pp/1p1QR3/8/1P5P/r4PP1/4R1K1 w - -|e5e8 c8e8 e1e8 g8g7 d5e5 b6f6 e8g8 g7g8 e5f6
1089|McO|c1c2|2kr1b2/pp2pp2/6p1/q3Pn2/5Qb1/2N5/PPR2B2/4KBN1 b - -|d8d1
1089|Ps|b8c8|2r5/2P5/8/1P4p1/3k1pP1/2N5/8/6K1 w - -|b5b6 d4c3 b6b7 c8c7 b7b8q
1089|gp|d5c4|1r3rk1/p1p2pbp/3p2p1/8/2Q4q/1PN1P2P/P4PP1/R1B2RK1 b - -|h4c4 b3c4 g7c3 c1a3 c3a1
1089|p5|f7h6|3k4/1pp5/p1p1KN1n/8/6P1/3P4/8/8 w - -|g4g5 h6f5 e6f5
1090|MU3|c5b4|6r1/7p/1p6/5R2/pkP4P/8/r7/2R4K w - -|f5b5 b4a3 c1c3
1090|MvU|g1h1|r1b1k3/p4pp1/1pp5/3pq3/2P5/2NBPPp1/PP4P1/2RQR2K b q -|e5h5 h1g1 h5h2 g1f1 h2h1 f1e2 h1g2
1090|Pq1|d5c5|8/6p1/8/1pK4k/pP6/P1P5/8/8 b - -|g7g5 c3c4 g5g4 c5b5 g4g3 c4c5 g3g2 c5c6 g2g1q
1090|f|d1c2|8/pp5p/4k3/4pp2/2br4/P3KP2/1PB3PP/4R3 b - -|f5f4 e3f2 d4d2 f2g1 d2c2
1091|MH|g7f6|3r4/R4p2/4rk1p/2p1N3/5P2/3p2PP/1P1K4/8 w - -|a7f7
1091|Pq1|d4c4|8/8/1p4p1/p4k2/P1K4P/1P6/8/8 b - -|f5g4 c4b5 g4h4 b5b6 g6g5 b6a5 g5g4 b3b4 g4g3 b4b5 g3g2 b5b6 g2g1q
1091|f5|e3d3|8/8/3k1p2/3pp2p/2nP3P/3K1NP1/6P1/8 b - -|e5e4 d3e2 e4f3
1092|MW|c4b4|3r3k/6p1/7p/6p1/1Q2PqP1/1P3P1P/P5R1/1K6 b - -|d8d1 b1b2 f4c1
1092|dc|a7a5|8/4rpkp/3R2p1/p3P3/1p1Q1P2/7P/2q3PK/8 w - -|e5e6 f7f6 d6d7
1092|z|b4b2|8/8/1p6/8/P1p1K3/2P5/1R6/1k6 b - -|b1b2 e4d4 b2b3
1093|M4|f8g7|8/3B2b1/3p3p/p7/P4Pp1/5kP1/5P2/4K3 w - -|d7c6 d6d5 c6d5
1093|M|g7g5|2r2rk1/pp5n/4p2P/3p2p1/2p2qP1/2P4R/PPQ2PK1/7R w - -|c2g6 g8h8 g6g7
1093|p|b7a7|2r1kbnr/Q3pppp/2qp4/2p5/4P3/2P2P2/PP1P1P1P/RNB1K2R b KQk -|c8a8 a7a8 c6a8
1093|p|b8c6|r1bqk2r/pppp1ppp/2n1p3/8/2PQ4/B3PN2/P3KPPP/5B1R w kq -|d4g7 d7d6 g7h8
1094|1|c3c4|8/8/p7/1p6/2P1k3/PP6/7K/8 b - -|b5c4 b3c4 e4d4 c4c5 d4c5
1094|ML|h8e5|r1b5/pp1pkp2/3qp2p/2p1Q1p1/1nP5/4PNP1/P3KPP1/R4B1R b - -|d6d3 e2e1 b4c2
1094|MO|c2b1|5k2/5P2/p3R1P1/1p3Pb1/2p5/2P5/PP1r4/1K6 b - -|d2d1 b1c2 d1c1
1094|MO|e2d3|8/3k4/4pp1p/3p2p1/Pb1P4/1P1KP1P1/2rN1PP1/1R6 b - -|c2d2
1094|Mas|b7b6|5rk1/p4p2/1p1QpP1p/q1p1P1p1/4p1Pb/1P2P2P/P2R4/2B3K1 w - -|d6f8 g8f8 d2d8
1094|d|b6d4|r2r1nk1/1p1b1pp1/p3p2p/3pP3/Pb1q3N/1QNB3P/1P3PP1/R2R2K1 w - -|d3h7 f8h7 d1d4
1095|Mcr|a8c8|2R5/P7/7p/4pppk/2n5/5PBK/r4P1P/8 b - -|g5g4 f3g4 f5g4 h3g2 c4e3 g2h1 a2a1 c8c1 a1c1
1096|MA|e6d5|7k/6p1/7p/1p1B3P/p1pPpr2/P1P3n1/1P4P1/1R4K1 b - -|g3e2 g1h2 f4h4
1096|Mas|h7e4|r4r1q/1pp5/1p1p4/3R4/2B1Q3/8/PP3kPP/4R2K b - -|h8h2 h1h2 f8h8 e4h7 h8h7 d5h5 h7h5
1096|f|b8d7|r1bq1rk1/pp1n2p1/2pb1n1p/3p1p2/8/3P1NP1/PPPBQPBP/RN3RK1 w - -|e2e6 f8f7 e6d6
1096|g|f1f4|r5k1/1bbp2p1/p3P3/1p6/2P2RPq/1Q2B3/PP5P/3R2K1 b - -|c7f4 e3f4 h4g4
1096|z1|b5b6|8/8/pk3p2/3p1P1p/1P1P3P/1K6/8/8 w - -|b3a4 b6c7 a4a5 c7b7 b4b5 a6b5 a5b5
1097|6|c8c4|8/8/3K4/8/2Q1k3/p7/P7/6q1 b - -|g1d4 c4d4 e4d4 d6e6 d4c3 e6d5 c3b2 d5d4 b2a2 d4c3 a2b1
1097|M2|e5f4|r3kb1r/ppqn1p2/2p2n2/7p/4Npp1/3P2P1/PPPB1PBP/R3R1K1 w kq -|e4f6 e8d8 e1e8
1097|M2|g6g5|8/kp1n1p2/p1p2q2/3p2p1/3N1P2/2P5/PP3Q2/1K6 w - -|d4c6 a7a8 f2a7
1097|fD|d3d5|6k1/2R2pp1/p6p/1p1r4/4p3/7P/1q3PP1/4Q1K1 w - -|c7c8 g8h7 e1e4 g7g6 e4d5 b2a1 g1h2
1098|M2|c6b4|6k1/r4pp1/p3p2p/1p1bP3/1n2N3/1P1B4/P4PPP/2R3K1 w - -|c1c8 g8h7 e4f6
1098|M2|g2h3|r4rk1/2p3bp/3p2p1/p1pPp1q1/2P1Pp2/P1NB1PnP/1PQ2R2/R4NK1 b - -|g3e2 g1h1 g5g1
1098|MR|h2h3|R7/P5pk/7p/8/5p1P/2N2P1K/6r1/4n3 b - -|g2g3 h3h2 e1f3 h2h1 g3g1
1098|M|h2g3|5r1k/4Q1pp/p1p5/2PpP3/P1pBb1P1/2P3K1/1P1r4/R5R1 b - -|f8f3 g3h4 d2h2 h4g5 h7h6
1098|c|g6d6|3r1k1r/BpR3p1/3q4/1B5p/5pn1/6P1/PP3P2/5QK1 w - -|a7c5 d6c5 c7c5
1098|e|g6h7|4Q3/r5pk/1p1Bp3/6P1/5P2/4Pb1q/8/6K1 w - -|g5g6 h7h6 e8h8 h6g6 h8h3
1099|3|c2c3|8/7p/2p3p1/p1pkPp2/Pr1p1P2/1PPR1K1P/6P1/8 b - -|b4b3 c3c4 d5c4 d3b3 c4b3 e5e6 d4d3
1099|MU|f8e7|r3r2Q/p3k1p1/2p1Pp1p/3p4/N7/q2B4/P1P3PP/b3R2K w - -|h8g7 e7d6 g7d7
1099|MsC|e2e4|r4rk1/1p2R1pp/p3p3/5q2/2p1Q3/2P5/PP3PPP/4R1K1 b - -|f5f2 g1h1 f2f1 e1f1 f8f1
1099|P|a5a4|2bk3n/8/2p1p2P/4P1PK/p3P3/8/8/8 w - -|g5g6 h8g6 h5g6 d8c7 h6h7 a4a3 h7h8q
1100|4|g5h4|8/8/p7/8/PP4Pk/5K1P/8/2b5 w - -|b4b5 a6b5 a4b5
1100|M|f5g6|4Q3/7p/5pbk/3p2p1/2pP4/2Pq3P/5PPK/8 w - -|e8f8 h6h5 g2g4 h5h4 f8h6 g6h5 h6h5
1100|P1|a4a5|8/8/6p1/P1K4p/4p2P/6P1/5Pk1/8 b - -|g2f2 a5a6 e4e3 a6a7 e3e2 a7a8q e2e1q
1100|P3|g2g3|8/8/6R1/5p1P/8/3p1kr1/8/3K4 w - -|g6g3 f3g3 h5h6 f5f4 h6h7 f4f3 h7h8q
1100|gd|f7f5|r4rk1/1p4pp/2pb4/3p1q2/p3n3/2PBP2P/PPQ2P2/2KRB2R w - -|d3e4 d5e4 d1d6
1100|q4|g6f5|8/4k2p/1pK5/2p2p2/P1B5/7P/8/6b1 w - -|c6b6 f5f4 a4a5 f4f3 a5a6
1100|vf|f8c8|2r3k1/pp3pp1/4b2p/3p4/1q1P4/1P1BQ3/6P1/2R3K1 w - -|c1c8 e6c8 e3e8 b4f8 d3h7 g8h7 e8f8
1100|vf|g1g2|r3r1k1/pp3ppp/8/3p2nq/2pR1Q2/2P1PP2/PPB2PKP/5R2 b - -|h5h3 g2g1 g5f3 f4f3 h3f3
1101|M6|b7b8q|1Q6/K7/3q4/k7/8/8/8/8 b - -|d6a6
1101|MB|e4d2|r2qkb1r/pp1np1p1/2p3p1/3p2Pp/3P3P/3BP3/PPPn1P2/R1BQK2R w KQkq -|d3g6
1101|MC|c1c8|2Rr2k1/p4pp1/1p3q2/7p/3N4/1P1nP2Q/P4PPP/6K1 b - -|f6f2 g1h1 f2e1
1101|MP|d1e1|6B1/1p4k1/6p1/p6p/2P5/1P6/P2QpqPP/4R2K b - -|f2f1 e1f1 e2f1q
1101|MW7|e6f5|4r3/p7/5p2/4rk2/2Q4p/P6P/1P4PK/8 w - -|c4g4
1101|Pq|d3c5|5b2/8/8/p1NK4/2P5/2k5/8/8 b - -|f8c5 d5c5 a5a4 c5d5 a4a3 c4c5 a3a2 c5c6 a2a1q
1101|c|g4f5|4rk2/7p/2p3p1/pp1p1B2/3b1Q2/7P/P5P1/7K b - -|e8e1 h1h2 d4e5 f4e5 e1e5
1101|q5|c6d4|8/3k4/1K6/3p4/3N4/6p1/8/8 b - -|g3g2 d4f3 d5d4 b6c5 d4d3
1101|qh4|d6f4|8/5k1p/5Pp1/3P2P1/1p3b2/pP6/6K1/2B5 w - -|c1f4 a3a2 f4e5 a2a1r e5a1
1102|MU|e3d2|7Q/4Bk2/1p6/2p1P3/2p5/2P3q1/3K4/RR1b4 b - -|g3d3 d2c1 d3c2
1102|Pq1|d4c4|8/8/1p6/6K1/2k5/p6P/P7/8 w - -|h3h4 b6b5 h4h5 b5b4 h5h6 c4c3 h6h7 c3b2 h7h8q b2a2 h8h2
1102|f|h6g6|6k1/pp2q1bR/2r1p1R1/3p1rN1/3P1P2/PnNQP1p1/1P2K1P1/8 b - -|b3c1 e2d2 c1d3 g6g7 e7g7 h7g7 g8g7
1103|MR|d6e5|r6k/1pp2pR1/p4N1P/4bP2/2n1p2P/8/P1P1K3/8 w - -|g7h7
1103|d|d5e3|8/p5k1/2p4p/1pb2Bp1/2P3P1/4n2P/PR1B1r2/7K w - -|d2c3 g7f8 b2f2
1103|q1|a7b6|8/8/1K6/2p5/1p6/8/PP4k1/8 b - -|c5c4 b2b3 c4c3
1103|q3|g3f4|8/5k2/5P2/p4R2/5K2/8/8/r7 b - -|a1f1 f4e4 f1f5 e4f5 a5a4 f5e4 a4a3 e4d3 a3a2
1104|MsC|e7e6|r5k1/ppp3pp/1n2r3/3qP2Q/1B1n4/8/PP4PP/4RRK1 w - -|h5f7 g8h8 f7f8 a8f8 f1f8
1104|M|e7e5|r2qkb1r/ppp3pp/2np1n2/4pbN1/3PpB2/1QP5/PP3PPP/RN2KB1R w KQkq -|b3f7
1104|kf|e7f5|r4r2/1b5k/1p4pp/bP3n2/P7/R2BB3/6PP/3R2K1 w - -|d3f5 f8f5 d1d7 h7g8 d7b7
1105|P7|f4f7|4R3/2P2q2/3P2kp/3K4/8/6p1/1P6/8 w - -|e8e6 g6g7 c7c8q
1105|P|g2g3|3r2k1/1Q4pp/5b2/p7/2P5/qP3NP1/3p1P1P/3R2K1 b - -|a3c1 d1c1 d2c1q
1105|p|b8d7|r4rk1/pp1n1ppp/3bb1q1/2p3B1/8/2PP1N2/P2QBPPP/R4RK1 w - -|f3h4 g6g5 d2g5
1105|vaf|a8d8|3rk2r/pp2bpp1/2p1p3/4P1Np/3R1P1P/8/PPP2PK1/3R4 w k -|d4d8 e7d8 d1d8 e8d8 g5f7 d8e8 f7h8
1106|MH|f5g6|2r5/p1r1kp1p/1p3pP1/1P1p4/3Nn3/R1PK4/4B1PP/R7 b - -|c7c3 a3c3 c8c3
1106|Mfs|e3h3|5rk1/1R3ppp/1nB1p3/3pP1q1/3Pb1P1/7r/5Q2/5RK1 w - -|f2f7 f8f7 b7b8 b6c8 b8c8 g5d8 c8d8 f7f8 f1f8
1106|M|b5c6|2kr1bnr/ppp2pp1/2Pp1q2/4p3/2B1P3/N1PP1P1p/P4P1P/R1BQ1RK1 b - -|f6g6 c1g5 g6g5 g1h1 g5g2
1106|P4|b3d1|4b3/8/4p3/K2p2k1/P2P1p2/2P5/1P6/3B4 b - -|e8h5 d1h5 g5h5 b2b4 f4f3 b4b5 f3f2 b5b6 f2f1q
1106|qD1|b4b3|8/8/8/5p2/2k2P1p/1p5P/P2K4/8 w - -|a2b3 c4d4 b3b4 d4e4 b4b5
1107|M|f8e7|4r3/4kpRQ/3ppp2/8/1p2PP2/1n6/r5PP/5qBK w - -|g7f7 e7d8 f7d7 d8c8 d7c7 c8b8 c7b7 b8a8 b7a7 a2a7 h7a7
1107|P1|g3h3|8/7p/1p1p1p2/1P3P2/1K4P1/7k/8/8 w - -|g4g5 f6g5 f5f6 g5g4 f6f7 g4g3 f7f8q
1107|h|b6f2|2rr2k1/5pp1/p4n1p/1p6/1P6/P4N1P/1B3bP1/R3R1K1 w - -|g1f2 c8c2 e1e2 c2e2 f2e2
1108|MH|f2e3|8/1b6/p1n5/1pBP1kp1/4Rn2/PN2KP2/1P5r/3R4 b - -|h2e2
1108|Mm|g2f3|5rk1/pp3ppp/8/7q/3P4/5P2/P1Q1bP1P/R3R1K1 b - -|h5g5 g1h1 e2f3
1108|M|e8e7|7k/p2Qr2p/1p4pB/4r3/4qP1p/6PK/P7/8 w - -|d7d8 e7e8 d8f6 h8g8 f6g7
1108|Pqh|c5d6|8/8/1pKb4/8/2k3P1/8/8/8 w - -|c6d6 b6b5 g4g5 b5b4 g5g6 b4b3 g6g7 c4c3 g7g8q
1108|d|b7b5|2r3k1/5Rbp/2n3p1/1p1B4/8/6P1/4K2P/8 w - -|f7c7 g8f8 c7c8
1108|eP|h4e4|8/2R4p/5k2/6p1/2KpQ3/6P1/2pr1PP1/8 b - -|c2c1q c4d5 c1c7
1108|qs|d7c8|1qQ3k1/1p3p2/2p2Pp1/p2p4/6B1/7P/5PK1/8 b - -|b8c8 g4c8 a5a4 c8b7 a4a3 b7c6 a3a2
1109|Mks|a8c8|2rq1rk1/1b1pbpp1/p3p2p/n3P3/Pp1PN3/4PN2/1PQ3PP/1BR2RK1 w - -|e4f6 g7f6 c2h7
1109|Mks|b8c8|2r1r2k/p1Q3Rp/5npB/3pp3/3q1P2/1P5P/P5PK/8 w - -|g7h7 f6h7 c7g7
1109|Mvc|f2f3|8/2R2pk1/8/3Nn1pp/4P3/5PKP/1r4P1/8 b - -|h5h4 g3h2 e5f3 h2h1 b2b1 c7c1 b1c1
1109|M|b3b2|5B2/3R3p/6p1/4Pp1k/4b3/6P1/1p3K2/r7 w - -|d7h7 h5g4 h7h4 g4g5 f8e7
1109|c|f7h7|6r1/1p5R/2k5/p2n2P1/3P2K1/2P5/PP6/8 b - -|d5f6 g4f5 f6h7
1109|h|d5e4|5rk1/7p/p1bqp1p1/1p4Q1/4p3/6P1/PPP4P/1K1R4 w - -|d1d6 f8f1 g5c1
1109|x|e1d1|r1b1k2r/ppp2p1p/2n3q1/3P2Q1/3P3P/2P3b1/PP4P1/RNBK1B1R b kq -|c8g4 g5g4 g6g4
1110|1|f2f4|8/8/8/8/5P1p/3k3P/1p6/1K6 b - -|d3e4 f4f5 e4f5 b1b2 f5f4 b2c1 f4g3
1110|6|g2f2|8/5pQ1/4p3/4P3/2K5/8/5k2/6q1 w - -|g7f7 f2e1 f7e6
1110|M2as|a7d4|r3rn1k/1ppq2p1/p1np1p1B/5b2/1PBbP3/P1N1Q1P1/5PK1/R6R w - -|h6g7 h8g7 e3h6
1110|M3|f6f5|1r6/1p1R1p1p/p1p1p1p1/5k2/5P1P/P4KP1/1PP5/8 w - -|d7f7
1110|MU3|f4g3|8/8/6k1/3R1p2/r6P/5PKP/4r3/5R2 b - -|f5f4 g3g4 e2g2
1110|Mk|g2f1|rn3rk1/pp1q1ppN/2pb1n2/3p4/3P4/2PQ4/PPB2P2/RNB2bK1 w - -|h7f6 g7f6 d3h7
1110|Ms|b4c3|5rk1/5ppp/4p3/3p4/2rPnQPq/2p4P/1P5K/R4R2 w - -|f4f7 f8f7 a1a8 c4c8 a8c8 h4d8 c8d8 f7f8 f1f8
1110|M|e5f6|r6k/p3RQpp/1n3q2/1p6/4P3/3P3P/5PP1/6K1 w - -|e7e8 a8e8 f7e8 f6f8 e8f8
1110|M|h7h5|8/6p1/4R3/5pkp/1pB1p3/1P3qP1/P4P1P/6K1 w - -|h2h4 g5g4 e6g6 g4h3 c4f1 f3g2 f1g2
1110|Pq1|d5c4|8/8/8/K1p2pp1/P1k1p3/4P1P1/5P2/8 w - -|a5b6 c4b4 a4a5 c5c4 a5a6 c4c3 a6a7 c3c2 a7a8q
1110|Pq6|e8e6|8/3K4/2p1Q3/8/6q1/1k2P3/8/8 b - -|g4e6 d7e6 c6c5 e3e4 c5c4 e6f7 c4c3 e4e5 c3c2 e5e6 c2c1q
1110|ead|b5c5|q2k3r/8/b3p1p1/2R1PpP1/P1Pp1P2/3P2Pp/3Q3K/R7 b - -|a8g2 d2g2 h3g2 h2g2 a6b7 g2f2 h8h2 f2e1 h2h1 e1d2 h1a1
1110|e|e6e5|8/8/8/4K1k1/2q5/8/5N1Q/8 b - -|c4c7 e5d5 c7h2
1110|im|b4d3|r2q1rk1/ppp3pp/1bn5/4pp2/2P5/PN1n1BPP/1P3P2/R1BQR1K1 w - -|f3d5 g8h8 d1d3
1111|Mas|g1h2|k2q3r/ppp5/4Q3/b2pN1p1/3Pb1P1/2P1P2P/PP3P1K/R4R2 b - -|h8h3 h2h3 d8h8 e6h6 h8h6 h3g3 h6h4
1111|Mks|d4a1|4rrk1/pp3p2/2p1p2R/7Q/8/1P1B2qP/P1PP2P1/b6K w - -|h6h8 a1h8 h5h7
1112|M2sE|h8g8|r4rk1/2pn1Nbp/p3Q1p1/qp3p2/1n1P1P2/1P1B2PP/P7/1KBR2Nb w - -|f7h6 g8h8 e6g8 f8g8 h6f7
1112|MU|b6a5|8/1B6/p1Q5/k1p3p1/P1nq4/8/1P4KP/8 w - -|c6a6 a5b4 a6b5
1112|MU|f8g7|3R4/1p3pkp/8/p7/P4NK1/7P/1r1b4/8 w - -|f4h5 g7h6 d8d6 f7f6 d6f6
1112|Mas|h1g1|2k4r/ppp1q3/4pb2/5p2/6n1/1PPN4/P2BQPP1/R3R1K1 b - -|h8h1 g1h1 e7h7 d2h6 h7h6 h1g1 h6h2 g1f1 h2h1
1112|Mks|d8f6|r4rk1/ppp2p2/2b1pqN1/2P3p1/3P4/3Q4/PPB4P/R5K1 w - -|g6e7 f6e7 d3h7
1112|M|b7a8|bn1k3r/p2p2pp/1p6/4P3/8/8/PP2qBPP/2R2RK1 w - -|f2h4 g7g5 h4g5 d8e8 c1c8
1112|M|e1f2|QR3bk1/5pp1/4p2p/3pP3/5BP1/8/P1r2qPK/8 w - -|b8f8 g8h7 f8h8 h7g6 h8h6 g7h6 a8g8
1113|M2U|e5g6|r2qkb1r/ppp2ppp/6n1/8/2p1NPb1/4Q3/PPPP2PP/R1B1K2R w KQkq -|e4f6
1113|M2dO|g8h7|4rq1b/5p1k/p3pBp1/1b1pP2P/3P4/1pr3P1/5PK1/1B1R3R w - -|h5g6 h7g8 h1h8
1113|P1|d4e5|8/8/8/4Kp1p/kp3P1P/8/P7/8 b - -|a4a3 e5f5 a3a2 f5g5 b4b3 f4f5 b3b2 f5f6 b2b1q
1113|Pq4|e2f3|8/7p/p3p2P/3pP3/k1p5/2P1BK2/8/8 b - -|a4b3 e3d4 a6a5 f3f4 a5a4 f4g5 a4a3 g5f6 a3a2 f6e6 a2a1q
1113|ivr|h7g8|3b2k1/1q3n2/1p3P2/2p1p1p1/2Pp3P/1P1Q3K/5N2/8 w - -|d3g6 g8f8 g6g7 f8e8 g7g8 e8d7 g8f7
1113|q1|f7g6|8/8/6K1/7p/5k2/7P/8/8 b - -|h5h4 g6f6 f4g3 f6e5 g3h3
1113|zD1|g3h4|8/8/p7/2p1k1p1/1p1p3P/1P1P3P/1PP1K3/8 b - -|g5h4 e2f3 e5f5
1113||h2g3|b1q1r1k1/5p2/4rn2/5N2/1R1Q2p1/2P3B1/PP3PP1/R5K1 b - -|e6e1 a1e1 e8e1 g1h2 c8f5 d4f6 f5f6
1114|M2P|c7c6|1r3r1k/p6P/2pp4/3Bbp2/8/3K4/6R1/7R w - -|g2g8 f8g8 h7g8q
1114|P|c7b7|2r3k1/1q2b1p1/2P1pp1p/3nN3/3B4/4P2P/2Q2PP1/6K1 w - -|c6b7 c8c2 b7b8q
1114|pP|a3a2|5b2/2k2B2/4PP1p/1pp5/8/2PN2P1/p2K4/5b2 w - -|e6e7 f8e7 f6e7 a2a1q e7e8q
1115|MasA|h4g3|5rk1/5pp1/1r1p1n2/2pPpN2/8/5Pp1/1P6/2KR1R2 w - -|f5e7 g8h8 f1h1 f6h7 h1h7 h8h7 d1h1
1115|Ma|e5e4|4rk2/pbp2pp1/1p3q2/2p2P2/4r2R/2P4Q/PP4P1/3R2K1 w - -|h4h8 f8e7 h8e8 e7e8 h3h8 e8e7 h8d8
1115|Pq|b2b1q|8/6K1/8/1k1p1p2/3P1P2/7P/2b5/1q2R3 w - -|e1b1 c2b1 h3h4 b5c4 h4h5 c4d4 h5h6 d4c3 h6h7 d5d4 h7h8q
1115|c|b4a4|8/p4ppk/7p/2q1P3/R3P1P1/1P5P/P1P5/1K3B2 b - -|c5g1 b1b2 g1f1
1115|m3|g3g2|6r1/8/p3pk2/Pp1p4/1P1P3p/2P1Rp1P/6r1/6RK w - -|e3f3 f6e7 g1g2
1115|v|e5e4|2r3k1/pp1b2p1/1qnb1r2/3p2NQ/3Pp3/2PB4/PP4PP/R1B4K w - -|h5h7 g8f8 h7h8 f8e7 h8g7 e7d8 g7f6
1115|zq1|e6d7|8/1p1k4/7p/2K3p1/2P3P1/7P/8/8 w - -|c5b6 d7c8 c4c5 c8b8 c5c6 b7c6 b6c6
1116|3|e7b7|3k4/1r6/4PK2/2p2P2/2rp4/8/8/R7 w - -|a1a8 d8c7 e6e7
1116|MPC|g6f6|r4rk1/1p3pp1/p4Q2/2p5/7P/1B1P2R1/PPPq1p2/1K3R2 b - -|d2e1 f1e1 f2e1q
1116|MasC|c3c8|2R2Q2/5p1k/6pp/3q4/8/1P2P3/5PPP/r5NK b - -|a1g1 h1g1 d5d1
1116|M|g1d1|6k1/p1pr1p1p/1pN1p1p1/8/PP1P2Q1/2P4P/3q1r2/2RR3K b - -|f2h2 h1g1 d2f2
1116|p|d2f3|r1br4/1n4k1/p2p1p2/1p1Pp2Q/1p2P3/2P1bN1P/P1B3P1/5R1K b - -|d8h8 h5h8 g7h8
1116|v|d5b6|8/pRr3p1/Pnpk1p1p/4p3/2P5/3B1PP1/3K3P/8 w - -|c4c5 d6c5 b7c7
1116|z1|f7g6|8/8/5pkp/6p1/6P1/5KP1/5P2/8 w - -|f3e4 g6f7 e4f5 f7e7 f5g6
1117|d|e3a7|1rr3k1/Qbq2ppp/4p3/p7/1pP1P3/5P2/PP1N2PP/1KR2B1R b - -|b7e4 d2e4 c7a7
1117|h|e6g4|3R4/p3rpk1/1r5p/3p2pP/R5b1/3B4/P1P3P1/7K w - -|a4g4 e7e1 h1h2
1117|k|e4e8|4r1k1/p4p1p/b2P2p1/2B5/p7/P6P/1b3PP1/3R2K1 w - -|d6d7 e8d8 c5e7 d8d7 d1d7
1117||c8h8|7R/1k1r1p2/ppb4p/2b2Qp1/P7/1Pp4P/2P2PP1/6K1 b - -|d7d1 g1h2 c5d6 f2f4 d6f4 f5f4 g5f4
1118|Mkdfs|a7c8|2N2k1r/1p2bpp1/1q3n2/2p1p2b/Q3P3/2P2PPp/PP5P/R1B2BK1 b - -|c5c4 c8b6 e7c5 c1e3 c5e3 g1h1 h5f3 f1g2 h3g2
1118|M|f5h6|r2q1rk1/pb2bppp/1p2p2n/2p5/2P1N1Q1/1P2P1P1/PB3PBP/2R2RK1 w - -|g4g7
1118|Pq1|e6f5|8/8/1p5p/5Kp1/2k5/4P1P1/7P/8 b - -|b6b5 e3e4 b5b4 e4e5 b4b3 e5e6 b3b2 e6e7 b2b1q
1118|fs|f6h5|3q1r2/5pk1/1r4p1/p3p1Pn/1pBpP3/3P1Q2/PPP2RK1/5R2 w - -|f3f7 f8f7 f2f7 g7h8 f7f8 d8f8 f1f8
1118|i|b7a6|rr4k1/p2bq1pp/Q3p3/5p2/2NPp3/4P2P/PP3PP1/R4RK1 b - -|d7b5 a6a5 b5c4
1118|x|d4b3|3r1r1k/p5pp/8/4p2P/1BB1PpP1/1n3P2/P1q5/K2R1Q2 w - -|c4b3 d8d1 f1d1 c2d1 b3d1
1119|Mkvr|b8b2|5rk1/4pRb1/3p4/2pP2Np/4P2r/5Q2/1q6/4R1K1 w - -|f7f8 g7f8 f3f7 g8h8 f7f8
1119|Pq3|b6d6|8/2K5/3R4/3rp3/1P1k4/8/8/8 b - -|d5d6 c7d6 e5e4 b4b5 e4e3 b5b6 e3e2 b6b7 e2e1q
1119|q3|c6f6|8/3k4/5RK1/4p3/2P2r2/8/8/8 b - -|f4f6 g6f6 e5e4 f6e5 e4e3
1120|MC|e1e4|8/5pkp/5np1/3p4/3PQ3/8/r2R1PPP/6K1 b - -|a2a1 d2d1 a1d1 e4e1 d1e1
1120|MR|c1c8|2R2qk1/1Q2b2p/p2pp2p/1p6/4N3/5n1P/PP3Pr1/3R3K b - -|g2h2
1120|e|e5d6|2R5/7p/1Q1bk1p1/p4p2/PpP1q3/1P4P1/7K/7b w - -|c8e8 e6f7 e8e4
1120|v|b3f7|r2qkb1r/ppp1pbpp/3p2n1/6B1/4P3/P1Q4P/1P1K1P2/R4BNR w kq -|f1b5 c7c6 b5c6 b7c6 c3c6 d8d7 c6a8
1120|z1|g7f6|8/5p2/5k2/pp3Pp1/7p/P4K1P/1PP5/8 w - -|f3g4 f6e5 g4g5
1121|ME|f2c5|6k1/2p2ppp/q1N1p3/2QP4/4P3/5P2/6PP/2Bn3K b - -|a6f1 c5g1 d1f2
1121|ME|f6g7|r4rk1/1b2ppPp/p2p2p1/q1p5/1n1P4/2N1BN1P/1PPQBPP1/2KR3R b - -|a5a1 c3b1 b4a2
1121|MO|h5h4|8/8/R6p/2p3p1/6Pk/P1B2P2/1P2K3/1r4r1 w - -|a6h6 h4g3 c3e5 g3g2 h6h2
1121|McE|b8c6|r2qkbr1/1ppbpp1p/1nn3p1/p3Q3/4N3/1B6/PPPP1PPP/R1B1K1NR w KQq -|e4f6
1121|e3|c4b3|8/8/7p/6p1/R2p1pP1/1k5r/1P2PK1P/8 w - -|a4a3 b3c4 a3h3
1121|r5|h6h7|8/p4p1k/1p2pK2/6P1/3P4/8/2n5/8 w - -|f6f7 c2d4 g5g6 h7h6 g6g7
1122|MH|d7a4|rn3rk1/5p1p/1q2p1p1/p2pP1P1/b1pP2N1/2P5/1P3PP1/R1B1K2R w KQ -|g4f6 g8g7 h1h7
1122|Ms|b3b7|3r1r1k/pQ4p1/5q1p/4p3/4R3/8/P4PPP/5RK1 b - -|f6f2 f1f2 d8d1 e4e1 d1e1 f2f1 e1f1
1122|P1|e6f5|8/p7/8/1PK2k1p/7P/8/8/8 w - -|c5c6 f5g4 c6b7 g4h4 b7a7 h4h3 b5b6 h5h4 b6b7 h3g2 b7b8q
1122|e4|f2h4|8/6p1/1B3k2/1pp2P1p/4K2b/P7/6P1/8 w - -|b6d8 f6f7 d8h4
1122|f|a7a8|q6k/7r/8/pp1p4/P5Q1/2P1r1P1/1P4KP/5R2 w - -|g4d4 h8g8 d4e3 d5d4 e3f3 a8f3 f1f3
1122|i|d7b6|6k1/4bpp1/pn1p1n1p/2pPp3/P1P5/8/R3QPPP/1q2B1K1 w - -|a2b2 b1a1 b2b6
1122|r|g8f8|3r1k2/Bp1r2b1/2p1Qnq1/8/8/8/PPP2PP1/2K4R w - -|a7c5 d7d6 c5d6 d8d6 e6d6
1122|r|g8h6|r2qr2k/4b3/6Qn/p1p5/npP5/3P1P2/BP3P1P/2KR4 w - -|g6h6 h8g8 d1g1 e7g5 g1g5 d8g5 h6g5
1122|v|b2d4|8/8/2k4p/pp1pP1p1/3b2P1/1P1K3P/P7/8 w - -|d3d4 b5b4 e5e6 c6d6 e6e7 d6e7 d4d5
1123|6|c7c8|Q1K5/8/3q4/4k1p1/4P1P1/8/8/8 b - -|d6f8 c8b7 f8a8
1123|Pq1|e4f3|8/8/7p/1p4p1/6P1/PK3k1P/8/8 w - -|b3b4 f3g2 b4b5 g2h3 a3a4 h3g4 a4a5 g4h3 a5a6 g5g4 a6a7 g4g3 a7a8q
1123|d|d8d4|rnb2rk1/1pp1bppp/p3pn2/4N3/3q4/2NB4/PPP2PPP/R1BQ1RK1 w - -|d3h7 f6h7 d1d4
1123|h|e6c4|2kr2n1/pp2q1b1/6p1/2p2pP1/2b1pB2/2Pn3N/PPQNPP2/R4K1B w - -|d2c4 d3f4 h3f4
1123|mh|e2a2|5r1k/1b1q1p2/p4n1p/1p1P2p1/8/P1Q4P/r4PP1/R2R2K1 w - -|c3f6 h8h7 a1a2
1123|p|e6d5|8/5k1p/6p1/p2p1p2/PpB5/1P2K1P1/5P1q/3R4 w - -|c4d5 f7f6 d1h1 h2h1 d5h1
1123|q1|d6c6|8/6p1/2k3Pp/p3p2P/4Pp2/KP3P2/8/8 w - -|a3a4 c6c5 a4a5 c5d4 b3b4 d4e3 b4b5 e3f3 b5b6
1123|z1|g4f3|8/8/5kp1/7p/5P1P/5K2/8/8 b - -|f6f5 f3e3 f5g4 e3e4 g4h4
1124|1|f4f5|8/8/6pp/pp1k1P2/2p3PP/P1P1K3/8/8 b - -|g6f5 g4f5 d5e5 f5f6 e5f6
1124|MU|d7e6|r4r2/pQ5p/3pkPpb/4pp2/8/8/PPP1qP1P/1K1R4 w - -|b7e7
1124|MW|g3f2|4k3/1R6/2p1p1pQ/p1P1q3/8/5P1P/P4KP1/3r4 b - -|e5e1
1124|Mvf|f7g7|6rk/1Q4Rp/p2p4/2pPpN2/2P1n3/P7/5PPP/4qBK1 b - -|e1f2 g1h1 f2f1
1124|M|b1a2|6k1/p5p1/2p1p3/2PpPr1P/5PR1/3bQ3/KP6/2Rq4 b - -|d1a4
1124|c|d4f6|r1b2rk1/1pqp1ppp/p2bpB2/8/4P1PP/2N2P2/PPPQ4/2KR1B1R b - -|d6f4 f6d4 f4d2
1124|f5|g6g5|8/5p2/7p/p3npk1/N7/4P1P1/5P1P/5K2 w - -|f2f4 g5f6 f4e5
1124|gd|c8d8|3rr1k1/p2Qqp1p/1p2p1p1/8/8/1P3P1P/PP1R2P1/5RK1 w - -|d7e7 e8e7 d2d8
1124|zq|f5g5|8/8/8/6rp/4k1pP/6K1/6P1/8 w - -|h4g5 e4f5 g3h4 f5g6 g2g3 g6f7 h4h5
1124||f4f3|8/8/8/7p/4p2P/5QP1/4kPK1/8 b - -|e4f3 g2g1 e2e1 g3g4 h5g4 g1h2 e1f2
1125|3|d5d6|8/1p4p1/3P1k1p/Pp6/1r6/3KRPP1/8/8 b - -|b4b3 d3d4 b3e3 d4e3 f6e6 d6d7 e6d7
1125|Mas|c3e2|5r1k/p1pR2pp/2Q5/2P5/7q/8/PP2N1PP/4b2K b - -|f8f1 e2g1 f1g1 h1g1 h4f2 g1h1 f2f1
1125|Mh|d8h8|7R/1p2rkp1/2b5/p1Q2pqp/8/6N1/PP3PPP/4R1K1 b - -|e7e1 g3f1 g5g2
1125|Mxs|e3f4|1k4r1/ppq2p1p/2p5/5Q2/2N2B2/2P5/PP3Pr1/3RR1bK b - -|g2h2 f4h2 c7h2
1125|f|b4e7|5r2/4b2k/p1n2Bp1/1q2p2p/3pP1P1/1P1P3P/2P1Q3/5RK1 w - -|f6e7 f8f1 e2f1 c6e7 f1f7 h7h8 f7e7
1125|g|d1f3|2kr3r/p1p2ppp/2pb3n/3pN3/3P1B2/P1N2Q1q/1PP2P2/R3R1K1 b - -|h3f3 e5f3 d6f4
1125|mh|e7d7|4rrk1/pp1Q1ppp/5n2/2pp2B1/8/3P3P/PPP2PP1/RN2R1K1 b - -|e8e1 g1h2 f6d7
1125|m|f8f7|r7/1pq2r1k/p4p1p/4N3/1P2p3/P5QP/2P3P1/6K1 w - -|g3g6 h7h8 e5f7 c7f7 g6f7
1125|x|b1c3|rnb4r/ppp1kBpp/8/4p3/3qQ3/2N5/PPPPKbPP/R1B2R2 b - -|c8g4 e4g4 d4g4
1125|z1|d2d3|8/8/1k5p/2p1p1p1/1p2P1P1/1P1KP3/7P/8 b - -|b6b5 d3c2 c5c4
1126|Mv|g8h8|r2q3k/pp4p1/2nbprB1/3p4/3p1P2/2P3P1/PP1N1P2/R2QK3 w Q -|d1h5 h8g8 h5h7 g8f8 h7h8 f8e7 h8g7 f6f7 g7f7
1126||c3c4|8/4kp2/8/4P3/1prPK3/1P6/8/8 w - -|b3c4 b4b3 e4d3 b3b2 d3c2 b2b1q c2b1
1127|4|d3d4|8/p6p/1b6/1P4PP/3k4/5K2/8/8 w - -|g5g6 h7g6 h5g6 d4d5 g6g7
1127|D|h2c2|7k/pp6/3P4/2Q5/2P1K1n1/P4Pr1/1Pq5/4R3 w - -|e4f4 c2d2 f4g3
1127|MR|g1g2|7k/2p2R1p/1p2pN2/p4p2/4b3/1P6/1PPK1Pr1/8 w - -|f7h7
1127|P3|f4g4|8/8/7R/P6p/1K4k1/8/6r1/8 w - -|h6g6 g4f3 g6g2 f3g2 a5a6 h5h4 a6a7 g2g1 a7a8q
1127|e|c2c7|5k2/p1Q4p/3p4/3PpNq1/4P2R/3P1b2/P4P2/4K3 b - -|g5g1 e1d2 g1d1 d2c3 d1c1 c3b4 c1c7
1127|mch|g2f1|r2qk1nr/ppp2pQp/3p4/8/4P3/8/PP1N1P1P/R1B2bK1 w kq -|g7h8 d8g5 g1f1
1127|m|e4c3|r2qk2r/ppp2pp1/2N3p1/3p4/3P4/2n1P3/PP3PPP/R1B1K2R w KQkq -|c6d8 a8d8 b2c3
1127|vr|g4h4|1r5k/p3q2p/3p4/3Pp3/5p1R/1P1Q1P2/P1P2P2/6RK b - -|e7h4 h1g2 b8g8 g2f1 h4h3 f1e1 g8g1
1128|6|b7c6|8/5qk1/2Q5/8/3P4/2p5/5P2/6K1 b - -|f7g6 c6g6 g7g6 g1f1 c3c2
1128|Pq1|h4g5|8/8/4pk2/4p1Pp/4K3/4P1P1/8/8 b - -|f6g5 e4e5 g5g4 e3e4 g4g3 e5e6 h5h4 e6d6 h4h3 e4e5 h3h2 e5e6 h2h1q
1128|e|d8f8|2r2r1k/p3pQ1p/3p4/6q1/8/1B5P/P5P1/5R1K w - -|f7f8 c8f8 f1f8 h8g7 f8g8 g7f6 g8g5
1128|fD|e2f3|6k1/pp1r1p1p/5np1/3r4/4q3/P4BQP/1P3PP1/1R1R2K1 b - -|d5d1 b1d1 d7d1 f3d1 e4e1 g1h2 e1d1 g3b8 g8g7
1128|f|f5f4|6k1/8/R6p/1N6/P4pnP/3r4/6K1/8 w - -|a6g6 g8f8 g6g4
1128|v|d4b2|5rk1/ppp3rp/2n1bp2/7Q/4N2R/3P4/PqP3PP/5R1K w - -|e4f6 b2f6 f1f6 f8f6 h5e8 f6f8 e8e6
1129|3|b4b3|6k1/6p1/3r1pPp/p4P1P/P7/1p1pKP2/3R4/8 w - -|d2d3 d6d3 e3d3 g8f8 d3c3 b3b2 c3b2
1129|M4|d3f5|8/p1p5/7p/3p1bp1/P1pP1kB1/5P2/1P3KP1/8 w - -|g2g3
1129|M4|f6g5|2b5/p3p3/1p1p4/2pP2bp/2P1PBpk/1P1B4/P4K2/8 w - -|f4g3 h4h3 d3f1
1129|MrH|h1h2|7k/2p1R3/1p3r2/p4pp1/P2P1n2/6N1/5P1K/6R1 b - -|f6h6 g3h5 h6h5 h2g3 h5h3
1129|Pq1|f4g4|8/8/7p/6p1/3KP1k1/8/8/8 w - -|e4e5 g4f5 d4d5 g5g4 e5e6 f5f6 d5d6 g4g3 e6e7 f6f7 d6d7 g3g2 e7e8q
1129|Pq|d1e3|8/8/p1p5/P2p3p/1p1PkPpP/1P2n1P1/5P2/4K3 w - -|f2e3 e4f3 f4f5 f3g3 f5f6 g3h2 f6f7 g4g3 f7f8q
1129|a|f3h2|4Q3/pp3pk1/2p2qbp/8/2B2b2/P1P4P/1P3PPN/6K1 b - -|f4h2 g1h2 f6f4
1129|efPr|g3g2|8/1P1N2k1/8/8/K1n5/8/6p1/8 w - -|b7b8q g2g1q b8f8 g7h7 d7f6 h7g6 f8g8 g6f6 g8g1
1129|gc|e8e7|7r/k2nrR2/3b3q/B2Qp3/8/3P2P1/PP5P/1K1N4 w - -|f7e7 d6e7 d5d7
1129|im|d6d8|3Q1r1k/p4ppp/5N2/1p2p3/4P3/6R1/qPP2PPP/2KR4 b - -|a2a1 c1d2 f8d8
1129|mh|f3h5|6k1/1p1q1p1p/p2B2p1/2pP1b1B/2P5/2Q4P/PP3PPK/8 b - -|d7d6 h2h1 g6h5
1129|m|c2g6|6k1/p2q1pp1/P1Nr2Qp/1P1R4/2p4P/4P3/5P2/3R3K b - -|d7h3 h1g1 d6g6
1129|qD1|e5e6|8/4kp2/4P2p/5K1P/8/8/8/8 b - -|f7e6 f5g6 e6e5 g6f5 e7d6 f5e4 d6e6
1129|s|e4f6|5rk1/ppp3b1/3p1NQp/8/8/2P1q2P/PP4P1/5R1K b - -|f8f6 f1f6 e3e1 h1h2 e1e5 g2g3 e5f6
1130|MdH|g6h6|8/R3N1pp/5p1k/7b/4PK2/7r/8/8 w - -|e7f5 h6g6 a7g7
1130|Mv|e4h1|1rb2k1r/4p2p/p1N1Pp2/1p1P4/2n4N/8/P3BK2/2B4q w - -|c1h6 f8g8 c6e7
1130|Mv|g8h8|2rq3k/6p1/3bprB1/p2p2p1/1pnP1P2/P1B1P3/1P2Q2P/R5K1 w - -|e2h5 h8g8 h5h7 g8f8 h7h8 f8e7 h8g7 f6f7 g7f7
1130|M|d1e1|2r1b3/5k2/4p2p/3pR1pP/8/1n1P2N1/1P3PP1/1K2R3 b - -|b3d2 b1a1 c8a8
1130|M|g1g2|6k1/p3B2p/1pp3p1/4P3/2PPp1q1/1P2b1N1/P4rR1/R2Q3K b - -|g4h3 g2h2 h3h2
1130|P1|d3c4|8/8/8/8/1pK2kp1/1P6/7P/8 b - -|f4f3 c4b4 f3g2 b4a5 g2h2 b3b4 g4g3 b4b5 g3g2 b5b6 g2g1q
1130|P6|c1g5|8/6K1/1Q5p/1p1p2qP/3P4/8/8/1k6 w - -|b6g6 b1c1 g6g5 h6g5 h5h6 b5b4 h6h7 b4b3 h7h8q
1130|e|b5b6|3rq3/3r1kpp/QP1p1p2/4p3/2P1P3/3P1N1P/1P3PP1/4K2R b K -|d8a8 a6b5 a8a1 e1e2 a1h1
1130|vD|f7e6|5r1k/p5qp/2Q1B1p1/1p6/4P3/2NP3P/PP4P1/7K b - -|f8f1 h1h2 g7e5 g2g3 f1f2 h2h1 e5g3 c6a8 h8g7
1131|6|f2g2|2q5/8/7p/3pP1pk/3P4/P2KP3/6Q1/8 b - -|c8c4 d3d2 c4a2
1131|MhC|d8d6|r5k1/p4ppp/2Qr4/2Ppp2n/2bP4/4PNqP/6P1/R6K w - -|c6a8 d6d8 a8d8
1131|M|b4d2|3r1rk1/p4pp1/7p/1p3N2/b7/3B2P1/3qPP1P/Q4RK1 w - -|a1g7
1131|i|d7c7|r4r2/1pk2p1p/1qp1pQ2/p7/P3B3/1P5P/2P2PP1/3R2K1 w - -|f6e7 c7b8 e7f8
1131|s4|f2e3|5k2/5p1p/8/8/pp1PPP2/3bK1P1/1P4BP/8 b - -|a4a3 b2a3 b4a3 e3d3 a3a2
1132|M2O|g7h8|rn5k/p1pqb3/1p1pp1B1/6p1/2PP2P1/P1N1Pb2/1P3P1B/R3K2R w KQ -|h2e5 h8g8 h1h8
1132|MsC|d5e4|r1b2r1k/ppp3pp/2P5/4N3/4Qq2/2P5/PP4PP/RN2R1K1 b - -|f4f2 g1h1 f2f1 e1f1 f8f1
1132|M|d8d4|6k1/pq3pp1/1p5p/8/1P1r1Q2/8/3r2PP/4RR1K w - -|e1e8 g8h7 f4f5 g7g6 f5f7 b7f7 f1f7
1132|P3|f7f5|1R6/8/8/1P3p2/4k2K/4r3/8/8 w - -|b8e8 e4d3 e8e3 d3e3 b5b6 f5f4 b6b7 f4f3 b7b8q
1132|P4|a2a3|8/8/3k4/5p2/2pP2PP/Pp3B2/1P5K/8 b - -|c4c3 b2c3 b3b2 g4f5 b2b1q
1132|af|e3e2|7k/7p/p6P/1p3B2/1P2p3/P4nP1/3rRK2/8 b - -|d2e2 f2e2 f3d4 e2e3 d4f5
1132|d|e2e4|4r1k1/1p2brpp/2p1Q3/q2p4/p3P3/P4P2/1PP3PP/2KR1B1R b - -|e7g5 c1b1 e8e6
1132|f|f5f6|8/8/5kp1/2P5/7P/2r2p1K/5B2/8 w - -|f2d4 f6e6 d4c3 f3f2 h3g2 f2f1r g2f1
1132|i|f3d4|r1b1k2r/pppp1ppp/2n5/4P1B1/2PN2n1/q1P5/P3PPPP/R2QKB1R b KQkq -|a3c3 g5d2 c3d4
1132|v3|b5b4|8/8/3p2p1/4p3/pkr1P2p/R2K1P1P/8/8 w - -|a3a4 b4a4 d3c4 a4a5 c4d5 a5b5 d5d6 b5c4 d6e5
1132|va|h1h5|6k1/6p1/3p4/6PR/1q1pP3/3P4/1PQ5/rNK5 b - -|b4e1 c2d1 a1b1 c1b1 e1d1
1132|v|b7b4|rr4k1/4ppbp/3p2p1/8/1q2P3/1Q2B3/1P3PPP/2R2RK1 w - -|c1c8 b8c8 b3b4
1132|z1|g5h6|8/5k2/1p1p2pK/p1p1p3/P1P1P2P/1P1P4/8/8 b - -|f7f6 h6h7 g6g5 h4g5 f6g5 h7g7 g5f4 g7f7 f4e3 f7e6 e3d3
1133|M6|b7b8q|KQ6/4q3/k7/8/8/8/8/8 b - -|e7e4 b8b7 e4b7
1133|M|d2c2|1r5k/8/3p1R2/3B2R1/ppPpPn2/3r4/PPK5/8 b - -|b4b3 a2b3 a4b3 c2c1 f4e2 c1b1 d3d1
1133|Pq1|c5b5|8/8/4p1k1/pK2P1pp/6P1/P1P2P2/8/8 b - -|h5h4 c3c4 h4h3 c4c5 h3h2 c5c6 h2h1q
1133|z1|g5h4|8/1p3p2/1k6/1Pp1P2p/2K4p/6P1/8/8 w - -|g3h4 b6c7 c4c5
1134|M6|h1f3|8/5p1p/4pk2/8/3P1P1K/5QP1/2q4P/8 b - -|c2h2 h4g4 h7h5
1134|M|d7b6|r1bqkb1r/ppp3pp/1n6/4PQ2/2PP4/2N5/PP4PP/R1B2RK1 w kq -|f5f7
1134|P1|e6d5|8/8/8/2pkP3/5K2/p7/P7/8 w - -|f4f5 c5c4 e5e6 d5d6 f5f6 c4c3 e6e7 d6d7 f6f7 c3c2 e7e8q
1134|P1|h3g2|8/8/p3p3/1p1pPp2/1P1P1K2/P3P3/6k1/8 w - -|f4g5 g2f3 g5f6 f3e3 f6e6 f5f4 e6d5 f4f3 e5e6 f3f2 e6e7 f2f1q e7e8q
1134|P|e3f4|8/p5pp/Kp2p3/5k1P/2P1pB2/8/P4P2/8 b - -|f5f4 a6a7 f4f3 a7b6 f3f2 c4c5 e4e3 c5c6 e3e2 c6c7 e2e1q
1134|v|f8f6|1r4k1/p1qb2p1/4prB1/1p1p3Q/3P4/P1P3P1/1P3PP1/2KR4 w - -|h5h7 g8f8 h7h8 f8e7 h8g7 e7d6 g7f6
1135|M3|b6b3|5R2/1p6/3p3p/p2Pk1p1/P5P1/1r2PK2/7P/8 w - -|f8f5
1135|Miv7|f7g6|1r6/1p2R2p/6k1/5pp1/3P2q1/2PK4/PP5r/4R3 w - -|e1e6 g6h5 e7h7
1135|Mks|b2a3|1r5k/2p3pp/p2p4/1p6/6RN/b5P1/B5PK/8 w - -|h4g6 h7g6 g4h4
1135|Ms|b5d5|k1r5/1p3pp1/p2Qb3/3qP1P1/2r4p/7P/5B2/R5K1 w - -|a1a6 b7a6 d6a6 a8b8 a6a7
1135|M|h3g4|rn2k1r1/pp2bp2/2pp3p/4pq2/2B3P1/2PP1N2/PP2QPK1/R1B1R3 b q -|f5g4 g2f1 g4g2
1135|d|d1e1|b3r3/6kp/6p1/p1q1nR1P/Pp6/1B4Q1/1P3PP1/4R1K1 b - -|e5f3 g3f3 e8e1
1135|pf|c5b6|1k1r2nr/ppp2pp1/1bn5/4pB1p/4N2q/3P3P/PPP2P1P/R1BQ1RK1 w - -|c1g5 h4g5 e4g5
1135|q|c5b4|8/8/p6p/5KpP/1Bk5/8/6P1/8 b - -|c4b4 f5g6 a6a5 g6h6 a5a4 h6h7 a4a3 h5h6 a3a2
1135|v5|b6c4|8/8/4pp2/1k4pp/1Pn5/P1K2PP1/6P1/8 w - -|a3a4 b5b6 c3c4
1136|2afs|h2g2|5rk1/7p/R3pr2/1p6/5pP1/2P2Q1P/PP2R1K1/3q4 b - -|d1e2 f3e2 f4f3 g2f1 f3e2
1136|MR|f7f5|r2n4/1b5k/p6p/1p3p2/1P2N1R1/P3b3/1r4PP/3R3K w - -|e4f6 h7h8 g4g8
1136|Mim|d8c8|2r2r2/3pkpQ1/pq2p2P/1p2Pb2/8/6P1/PP3P2/2R3K1 w - -|g7f6 e7e8 c1c8 b6d8 c8d8
1136|Pq3|e4d4|8/5k2/3K3p/6p1/2PR4/4P3/8/3r4 b - -|d1d4 e3d4 g5g4 c4c5 g4g3 c5c6 g3g2 c6c7 g2g1q c7c8q g1d4
1136|ea|e5c4|4r1k1/1p4p1/p7/8/2N5/1P6/1Pr2PPP/4RK1R b - -|e8e1 f1e1 c2c1 e1d2 c1h1
1136|e|e4g5|3r2k1/p4p1p/2p2Q2/6N1/8/4P3/PPP1K1PP/3r4 b - -|d8d2 e2f3 d1f1 f3e4 f1f6
1136|fr|c7d8|rn1k1b2/3r3p/1R1p2p1/2p5/3q1P2/1Q6/5PPP/1R4K1 w - -|b6b8 a8b8 b3b8 d8e7 b1e1 e7f7 b8e8 f7g8 e8d7
1136|x|e7e6|4r1k1/1p4p1/1p1Nrq1p/2p5/4Q3/P7/5PPP/4R1K1 w - -|d6e8 e6e8 e4e8
1136|zq|f4e5|8/p7/Pp2pk2/1Pp1B2p/2P1P3/5K1P/8/8 b - -|f6e5 f3e3 h5h4 e3d3 e5f4
1136||a4c6|N2k3r/q4ppp/p1Q1p3/3p4/1b1Pn3/6B1/PP2PPPP/R2K1B1R b - -|a7d4 d1c2 d4d2 c2b3 e4c5 c6c5 b4c5
1137|1|b5b6|8/8/1K6/8/2P5/p1k5/P7/8 b - -|c3c4 b6a5 c4c3 a5a4 c3b2 a4b4 b2a2 b4c3 a2b1
1137|MfL|f2g3|4k3/8/p2Rn3/1p2N1p1/1P2P2n/5PKp/PB5r/8 b - -|h2g2 g3h3 e6f4
1137|MrU|c1h1|3r3k/pp3p2/4p1P1/8/5P1P/3p1Q2/P2K4/q6r w - -|f3h5 h8g7 h5h7 g7f6 h7f7
1137|M|c6d4|1r1qkb1r/pppb1ppp/5n2/8/2Bnp3/1Q6/PP1B1PPP/RN2K1NR w KQk -|c4f7 e8e7 d2b4 c7c5 b4c5
1137|M|h8e8|4r3/p3b1pp/q1p1k3/2p2n2/5QP1/3P4/P1PB1P1P/6K1 w - -|f4f5 e6d6 d2f4
1137|fr|b7a7|4r3/Q5pp/6k1/3P1b2/3n4/8/PP3PPP/2BK4 b - -|f5c2 d1d2 e8e2 d2c3 d4b5 c3c4 b5a7
1137|f|c2b1|1r4k1/2p2pp1/4pb1p/p1P5/Pq1P4/2r1P1PP/R2N1P2/RQ4K1 b - -|b4b1 a1b1 b8b1 d2b1 c3c1 g1g2 c1b1
1137|k|e1e4|5rk1/1p4p1/p1p2q1p/8/3PR3/2P3PP/P2Q2P1/6K1 b - -|f6f1 g1h2 f8f2 d2f2 f1f2
1137|m|d3d5|rnb1r1k1/pp3ppp/8/2qQb3/8/2N2N2/PP2BPPP/2R1K2R b K -|e5c3 c1c3 c5d5
1137|p|e7a7|r5k1/q5bp/2p3p1/p1Nppp2/8/1RP1Q1P1/P3PP1P/6K1 w - -|b3b7 a7b7 c5b7
1138|2|g3h4|rnb1k2r/ppppqppp/8/8/3PnB1P/5N2/PPP1K2P/RN1Q1B1R b kq -|e4c3 e2d2 c3d1
1138|M2|d6f4|4r2k/p1R3p1/6qP/2pp4/5b2/2P5/PP1BrP2/2K4R w - -|h6g7 h8g8 h1h8
1138|Madcs|b1d2|4b2r/5pk1/p3p1pr/1p1pP2n/1P1Pq3/P3P3/3NBQRP/6RK b - -|h5g3 f2g3 h6h2 g3h2 h8h2 h1h2 e4h4
1138|MasO|d1e3|5rk1/2p3b1/1p1p4/p1PPp2p/2P1Pr1q/P2QNpR1/3B1PbN/2R3K1 b - -|h4h2 g1h2 f4h4 g3h3 h4h3 h2g1 h3h1
1138|afr|d8d7|r6r/p2q1kb1/3p1n1p/1p6/2p5/2B1R1QP/PPP2PP1/4R1K1 w - -|e3e7 d7e7 e1e7 f7e7 g3g7
1138|f|f1f3|r1bk4/ppppqB2/6Pb/4n3/3Q4/2N2R2/PPP3PP/R5K1 b - -|e5f3 g2f3 h6e3 d4e3 e7e3
1138|q3|a4g4|2k5/pp6/6R1/7p/6rP/6P1/8/6K1 w - -|g6g4 h5g4 h4h5 c8d7 h5h6
1138|z1|a5a4|8/4k3/4p3/1K1pP3/p7/2P5/8/8 w - -|b5a4 e7d8 a4b5 d8c7 b5c5
1139|M6|c1h6|8/2p5/7Q/2k1q2P/1p6/pP6/P1P5/1K6 b - -|e5b2
1139|MH|b1c2|6k1/1p5p/p4B2/8/2p5/Pn5P/1PK2RP1/3r4 b - -|d1c1
1139|Mac|g1c1|2r4k/Bp5p/p5p1/4P3/4q3/1P5Q/P5RP/2R4K b - -|c8c1 a7g1 c1g1 h1g1 e4e1
1139|MmA|d5h5|5rk1/pp3pp1/4p1N1/7q/6QP/1P1p2P1/P1r1p2K/4R3 w - -|g6e7 g8h7 g4h5
1139|PD5|e7f8|5k2/8/2p1n1KP/1p6/8/8/8/8 w - -|h6h7 e6f4 g6h6 f4d5 h7h8q
1139|adcs|b3d5|3rbk2/5p1p/3b1Pp1/1ppBN1P1/8/P1P4P/1P4K1/4R3 b - -|d6e5 e1e5 d8d5 e5d5 e8c6 g2g3 c6d5
1139|afrs|b4b3|5R2/5p2/1kb1p1p1/3pP2p/5P2/1r1N2PK/7P/8 w - -|f8b8 c6b7 b8b7 b6b7 d3c5 b7c6 c5b3
1139|a|g8h8|3r3k/4bq1p/p2pR2P/1p1P4/5PQ1/2P2KP1/PP6/8 w - -|g4g7 f7g7 h6g7 h8g7 e6e7
1139|h|c1b1|7k/p3p1b1/2n3p1/7p/8/2N2N1P/Pr3PP1/1R4K1 b - -|g7c3 b1b2 c3b2
1139|i|d5e6|r2k3r/ppp5/2npPNpq/8/4PRp1/1N6/PPP3PP/R4QK1 b - -|h6h2 g1f2 h2f4
1139|v|e2d3|r3kb1r/p3pp2/1pP1b3/1PP1qnpp/Q7/2NBB2P/1P3KP1/4R2R b kq -|e5g3 f2f1 f5e3 e1e3 g3e3
1140|Mas|b7b8q|1Q6/2Q4p/3p2pk/4p3/4P2r/3P1P2/2P2qPP/6RK b - -|h4h2 h1h2 f2h4
1140|MsO|g2h1|r5k1/p5pp/2p3r1/n1b4b/4PP2/2NB1P2/PPP4P/R1B2R1K b - -|h5f3 f1f3 g6g1
1140|MxC|c2c4|2r3k1/5pp1/Q6p/3P2q1/2R5/8/P5PP/2R4K b - -|g5c1 c4c1 c8c1 a6f1 c1f1
1140|v|b5c4|5k2/5p2/3b1q1p/8/2Q1B2P/8/P4PP1/6K1 b - -|f6a1 c4f1 d6h2 g1h2 a1f1
1141|M7|g4h4|2RR4/p4pk1/5p2/4q2p/7K/1P3P1P/P5P1/8 b - -|e5g5
1141|MH|f5f6|8/8/3pBPR1/7p/5kn1/7K/PP1r4/8 b - -|d2h2
1141|ML|c5h5|8/3B2r1/5k2/7R/3n3K/7P/8/8 b - -|d4f3
1141|Mks|g4e2|r2q1rk1/5pb1/1np1p2p/pp4N1/3PN3/2P3P1/PPQ1bPPR/2KR4 w - -|e4f6 d8f6 c2h7
1141|Ms|d2a5|5rk1/p1R3p1/4pq1p/Q2p4/3r4/8/PP3PPP/5RK1 b - -|f6f2 f1f2 d4d1 a5e1 d1e1 f2f1 e1f1
1141|Ms|d7b5|5rk1/5ppp/3p4/1b1Pp1q1/R1P5/4PQ2/1r4PP/5RK1 w - -|f3f7 f8f7 a4a8 g5d8 a8d8 b5e8 d8e8 f7f8 f1f8
1141|cf|g2f3|6k1/1p5p/p5p1/3pNq2/P1pPn3/2P2QP1/1P5P/5K2 b - -|e4d2 f1e2 d2f3
1141|v|c3d4|8/6pk/p7/5p1p/P2Q1q2/1P3P1P/5rP1/3R3K b - -|f2f1 d1f1 f4d4
1141|v|d7d5|4r1k1/5pp1/5bp1/1p1R4/3q2P1/1Q4BP/PP3P2/6K1 b - -|e8e1 g1g2 d4e4 b3f3 e1g1 g2g1 e4f3
1142|Macs|f3f7|6k1/p1p2rpp/3b4/3Q4/8/1P4qP/P1P3P1/4R1K1 w - -|e1e8 d6f8 e8f8 g8f8 d5d8
1142|Mas|h8g8|1r2qrk1/6p1/pn2pbP1/1p1p1p2/2nP1P2/P1NBP3/1P2K3/2BQ3R w - -|h1h8 g8h8 d1h1 f6h4 h1h4 h8g8 h4h7
1142|Mv|e4c6|1k4rr/1ppqpp2/n1b3p1/PN2p2p/2P5/4Q3/3P2PP/2B3K1 w - -|e3a7 b8c8 a7a8 a6b8 b5a7 c8d8 a8b8 d7c8 b8c8
1142|e7|b7b8q|1Q6/K7/5k1p/5pp1/4r3/8/8/2R5 b - -|e4a4 a7b7 a4b4 b7c8 b4b8
1143|3|g1g3|8/6k1/6P1/p7/P1pr4/6RK/8/8 b - -|d4d3 h3h4 d3g3 h4g3 c4c3 g3f3 c3c2
1143|D|c2b2|8/8/8/1pB5/1P4p1/1k4r1/pR4P1/2K5 b - -|b3a3 b2a2 a3a2
1143|M7|e2e1q|6k1/5R2/6KP/p1r5/8/8/P7/4q3 w - -|h6h7 g8h8 f7f8
1143|MC|e2f2|6k1/p4ppp/5q2/2pQ4/P7/2P3P1/2r2r1P/5RK1 w - -|d5a8 f6d8 a8d8
1143|MOH|g2h3|2r3k1/6pp/p2bp2r/1p1b1p2/1PPNp3/P3Pn1P/1N1BQP2/2R2R1K b - -|h6h3 h1g2 h3h2
1143|Ma|e4f5|rn3rk1/6p1/p2p1pq1/1p3b1R/8/1PP2P2/2P1Q1P1/1K5R w - -|h5h8 g8f7 h8f8 f7f8 h1h8 f8f7 e2e8
1143|MsC|g8a8|Q7/4kr2/p6p/1p6/6R1/2P5/P1Pq2PP/R5K1 b - -|d2f2 g1h1 f2f1 a1f1 f7f1
1143|Ms|a8f8|5rrk/2RQ2pp/p7/4P3/7N/4n3/q1P2pPP/2R4K w - -|h4g6 h7g6 d7h3
1143|P1|g5h4|8/8/8/8/7K/5k1p/5P1P/8 b - -|f3g2 f2f4 g2h2 h4g4 h2g2 f4f5 h3h2 f5f6 h2h1q
1143|Pq6|c5d5|8/7p/2K5/3Q1k2/3P4/1q6/8/8 b - -|b3d5 c6d5 h7h5 d5d6 h5h4 d4d5 h4h3 d6c7 h3h2 d5d6 h2h1q
1143|g|h5h4|r1b2rk1/ppppnp2/6pp/3Pb3/2N1P2q/2PB1R2/PP1QN1P1/R6K w - -|f3h3 h4g5 d2g5 h6g5 c4e5
1143|h|f6g6|r4rk1/ppp2ppp/6q1/2PPn3/1P3pbb/P1NP1N2/1B1K2PP/1R1Q1R2 w - -|f3e5 g4d1 e5g6
1143|p3|c2c3|8/8/pp3p1p/2prk1p1/P1R3P1/1PP1P2P/4K3/8 b - -|b6b5 a4b5 a6b5 c4f4 g5f4
1143|q6|e6f6|8/8/1p3KQ1/7p/2q4P/6P1/3k4/8 b - -|c4c6 f6g7 c6g6 g7g6 b6b5 g6h5 b5b4 h5g4 b4b3
1143|qD1|d3e4|8/p7/1p6/1Pk4p/P3K1pP/6P1/8/8 b - -|c5b4 e4f4 b4a4 f4g5 a4b5 g5h5 a7a5 h5g5 a5a4
1143|z1|f3g2|8/8/6p1/5k1p/4p2P/4P1P1/6K1/8 b - -|f5g4 g2f2 g4h3
1144|2f|b7d5|2rr3k/p3p1bp/1p2Q1pq/3bNp2/8/1PP3NP/5PP1/2R2RK1 w - -|e5f7 h8g8 f7h6
1144|Mks|e2d3|r6q/1p1k1ppr/2n1p3/p1BpP1P1/P5n1/2PQ2P1/1P4B1/RN3RK1 b - -|h7h1 g2h1 h8h2
1144|Mr|e6f6|7k/p1R2p2/3p1qp1/7p/3P3P/6P1/3Q3K/1r6 w - -|d2h6 h8g8 c7c8 f6d8 c8d8
1144|M|d2c4|1k3r2/p7/6q1/3Q3p/2NP4/2P3P1/PP5P/6K1 b - -|g6b1 g1g2 b1f1
1144|M|f3e5|r4r2/pb2k1pQ/1p2pqB1/4N3/8/8/PP3PPP/2R1R1K1 b - -|f6f2 g1h1 f2g2
1144|M|f6e7|7k/4b1p1/6Bp/p1p2P1K/Pp2Q2P/8/2P2q2/8 w - -|e4a8 e7f8 a8f8
1144|Pq3|c5c4|8/pp6/8/7R/1rk5/7P/6P1/6K1 w - -|h5h4 c4c5 h4b4 c5b4 h3h4 b4a3 h4h5 b7b5 h5h6 b5b4 h6h7 b4b3 h7h8q
1144|Pq6|a7a2|8/4QK2/1pk5/8/6P1/8/q7/8 w - -|e7e6 a2e6 f7e6 b6b5 g4g5 b5b4 g5g6 b4b3 g6g7 b3b2 g7g8q b2b1q g8c8
1144|m|e5e4|r1b1k2r/pppp1ppp/1bn2n2/3N4/4qP2/3QB3/PPP3PP/2KR1B1R w kq -|d5f6 g7f6 d3e4
1144|vP4|c4b4|8/pb6/6P1/2P1p3/Pk6/5p2/5K2/8 w - -|g6g7 b7d5 c5c6 d5c6 g7g8q
1145|MfsH|d8d4|5r1k/1p4p1/p4Nnp/4P3/P2r1p2/7R/1P3P2/2K4R w - -|h3h6 g7h6 h1h6 h8g7 h6h7
1145|M|f3h3|7k/p5qp/3p1p1Q/2p1pPr1/P3P3/1P1P3R/2P3PP/6K1 b - -|g5g2 g1f1 g2g1 f1f2 g7g2 f2e3 g1e1
1145|Pq1|e4d5|8/8/8/3K3p/6k1/4P1P1/8/8 b - -|g4g3 e3e4 h5h4 e4e5 h4h3 e5e6 h3h2 e6e7 h2h1q
1145|Pq4|a3b4|8/8/p1K5/8/1b6/1k3P2/8/4B3 w - -|e1b4 b3b4 f3f4 a6a5 f4f5 a5a4 f5f6 b4b3 f6f7 a4a3 f7f8q
1145|Pq|e3c3|8/2R4p/6p1/1K3p2/1Pn4k/2r5/6P1/8 w - -|c7c4 c3c4 b5c4 h4g3 b4b5 f5f4 b5b6 g3g2 b6b7 f4f3 b7b8q
1145|cf|f7g6|r4rk1/6b1/2p3p1/pp1q1B2/2np4/2P4Q/P4P2/R1B2RK1 w - -|f5e6 f8f7 e6d5
1145|d|e4e1|4r3/pp3pk1/2p3p1/3p1p2/P2P3b/2P4q/1P4RN/4rQRK w - -|g2g6 f7g6 f1h3
1145|f|e5f4|8/5p2/4k3/pN1p3p/Pb3p1P/1P4P1/2r2PK1/1R6 w - -|b5d4 e6e5 d4c2
1145|h|e8g8|r1b2rk1/5ppp/1pp1p3/3pPn2/1b1P4/P1N5/1B2NPPP/R3K2R w KQ -|a3b4 a8a1 b2a1
1145|p|e5e6|3r2bQ/pp4p1/1q2R1kp/3P4/8/8/PP3PPP/1R4K1 b - -|g8e6 h8d8 b6d8
1145|q1|g6f6|8/8/5k2/8/P4pp1/1P2p3/4K2P/8 w - -|a4a5 f6e5 a5a6 e5d4 a6a7
1146|1|b8c8|2K5/8/1k6/pp6/1P6/P7/8/8 b - -|a5b4 a3b4 b6c6 c8b8 c6d5 b8b7 d5c4 b7b6 c4b4
1146|MPr6|c2c1q|7k/5K2/p5PP/1p6/P7/8/8/2q5 w - -|g6g7 h8h7 g7g8q h7h6 g8g6
1146|Mas|f1f7|6rk/p1p2Rpp/7r/3P4/1P1q4/Q5N1/P5PP/6RK b - -|h6h2 h1h2 d4h4
1146|Mv|g8h8|rnbq3k/ppb3p1/2p1prB1/2P2pp1/3PpP2/4P3/PP4PP/R1BQ2K1 w - -|d1h5 h8g8 h5h7 g8f8 h7h8 f8e7 h8g7 f6f7 g7f7
1146|M|g3f4|7r/1p4k1/p1ppqrp1/4p3/2P1BP2/1P6/P3QPKP/3R1R2 b - -|e6h3 g2g1 h3h2
1146|c|f2d4|5rk1/2R1bqpp/1p2p3/pN1pP3/P2B4/3Q4/1P4PP/7K b - -|f7f1 d3f1 f8f1 d4g1 e7c5 c7c8 g8f7 c8c5 b6c5
1146|e|d6b5|k5r1/P7/1p2p3/1N1p4/5P2/2P2n1p/7P/R4K2 b - -|g8g1 f1f2 g1a1
1147|D7|d5c6|rR6/P5pk/2q2p1p/8/2P5/7P/6P1/R6K w - -|b8a8 c6a8 c4c5
1147|M2U|d7d5|r1bqkb1r/ppp2ppp/8/3p4/2n1N3/8/PPPPQPPP/R1B1K2R w KQkq -|e4f6
1147|M3|e2g2|8/1R6/8/k1K5/p7/8/P5r1/8 w - -|b7a7
1147|MUH|d5e4|4r2r/3q1pn1/1pp3kp/p4Np1/4ppP1/1PPP1Q2/2P2PKR/7R w - -|h2h6 h8h6 h1h6
1147|Mv|e3e4|5rk1/3b3p/R1pNp2b/2P1P3/1P1NQ2q/1P1P1Pp1/6P1/4R1K1 b - -|h4h2 g1f1 h2h1 f1e2 h1g2 e2d1 g2d2
1147|Mv|g8h8|r2q3k/1p1n2p1/4prB1/pN1pp3/Pb1P4/1Pp5/2P1QPPP/R5K1 w - -|e2h5 h8g8 h5h7 g8f8 h7h8 f8e7 h8g7 f6f7 g7f7
1147|P1|g5h5|8/5p2/7p/4P2k/4K3/8/8/8 w - -|e4f5 h5h4 f5f6 h4g3 f6f7 h6h5 e5e6 h5h4 e6e7 h4h3 e7e8q
1147|acf|a1c1|2r3k1/1p3pp1/pq6/3pNB2/1P1P3p/P3PRnP/6P1/2R1Q1K1 b - -|c8c1 e1c1 g3e2 g1h2 e2c1
1147|e|g6f6|6Q1/p7/1p3k1p/3b4/3q4/7P/P4PP1/6K1 w - -|g8h8 f6e6 h8d4
1147|z1|f5f6|8/8/1p2pk2/2p4p/p1P2PpP/P3K1P1/1P6/8 w - -|e3e4 f6f7 e4e5 f7e7 f4f5 e6f5 e5f5
1148|D|h8h7|8/3k3R/3Bp1pP/4P1P1/2b5/5P2/1r1p4/3K4 b - -|d7c6 h7c7 c6d5 c7b7 b2b7
1148|MH|g7e6|8/2R5/4Nbk1/1PPp4/3Pn3/3KP3/3B3r/8 b - -|h2d2
1148|Mf|e5d5|8/1pp3p1/8/2PR4/5pk1/1r6/5PKP/B7 b - -|f4f3 g2f1 b3b1 d5d1 b1d1
1148|MsB|d4f3|2rr2k1/p3bppp/4p3/4P2P/8/2Pb1N2/PP1N1PP1/2KR3R b - -|c8c3 b2c3 e7a3
1148|Pq1|g2g4|8/8/4K2k/p6P/6P1/8/8/8 b - -|a5a4 e6f6 a4a3 g4g5 h6h5 g5g6 a3a2 f6f7 a2a1q
1148|P|c7d7|6k1/3r1p1p/b1P3p1/8/8/2R2KP1/P3r2P/8 w - -|c6d7 e2d2 c3c8 g8g7 d7d8q d2d8 c8d8
1148|fr|f3e2|8/N7/8/8/4Pppk/1P4p1/4B1K1/8 b - -|f4f3 e2f3 g4f3 g2f3 h4h3 e4e5 g3g2
1148|f|e4f5|r5k1/ppp2ppp/1n1p4/3PrPq1/8/2NBR2P/PP3PPQ/R5K1 b - -|e5e3 f2e3 g5e3 g1h1 e3d3
1148|p|d5g2|r3k2r/pppb1ppp/2nb4/4p1N1/8/3P3P/PPPBBPq1/R2QK2R w KQkq -|e2f3 g2h1 f3h1
1149|6|d6f4|8/8/p4k1p/2p3pP/Pp3qP1/1P1PQ3/5K2/8 w - -|e3f4 g5f4 f2f3
1149|Dr4|e5f4|8/7p/8/5P2/2kppBP1/3p3P/3K4/8 b - -|e4e3 f4e3 d4e3 d2e3 c4c3 f5f6 d3d2 e3e2 c3c2
1149|MW|f6e5|6r1/p1pbqr1k/2pb4/3pp3/8/3P3P/PPPBQPP1/R3R1K1 w - -|e2h5 h7g7 h5h6
1149|Ma|b6f6|4Rrk1/ppp2ppp/5q2/8/2P3Q1/1P3P1P/1r6/4R2K w - -|e8f8 g8f8 g4c8 f6d8 c8d8
1149|Mks|a1e5|r4rk1/5ppN/p1nb4/1pppqQ2/8/PP1BP2P/3P1PP1/1N3RK1 w - -|h7f6 e5f6 f5h7
1149|M|e5f4|r2q1rk1/ppp5/3p1ppP/3P4/4PbQ1/8/PP4P1/R4R1K w - -|g4g6 g8h8 g6g7
1149|Pq3|c4c5|8/8/p1r3p1/2k3K1/7P/8/R7/8 w - -|a2c2 c5b5 c2c6 b5c6 g5g6 a6a5 h4h5 a5a4 h5h6 a4a3 h6h7 a3a2 h7h8q
1149|ef|f2e3|8/1pp1R3/p7/1b3k2/8/1P2K1PP/P2r2P1/4N3 b - -|d2e2 e3f3 e2e7
1149|v|c1g5|1r5r/pq2pk2/3pR3/1pp2PB1/2Pb2P1/3P1Q2/PP4K1/R7 b - -|h8h2 g2h2 b7f3
1149|v|c2b1|8/5pk1/p4pp1/1p2b3/8/qP1QP2P/P3RPP1/1B4K1 b - -|a3c1 e2e1 c1e1 d3f1 e5h2 g1h2 e1f1
1149|v|d2e3|R7/5pkp/3p3r/P5p1/8/4QPPq/7P/3R2K1 b - -|h3h2 g1f1 h2h1 f1e2 h6h2 e2d3 h1d1
1150|Mdh|e2g4|1k5r/ppp2p2/8/2N5/P5Qq/3B4/1PP2PK1/R6R b - -|h4g4 g2f1 h8h1
1150|M|b7a7|2k3r1/R2R1p2/p7/2Np4/8/1P1P1r1p/P1P4K/8 b - -|g8g2 h2h1 f3f1
1150|M|b7a8|k2r3r/p1p5/1n3pb1/N5p1/2Q5/4q3/PP1R3P/2K4R w - -|c4c6 a8b8 c6b7
1150|M|e7f8|r2qrbk1/1p1b1p2/p1n1pn1Q/3p2N1/3P4/N1PB3P/PP3PP1/4RRK1 w - -|d3h7 f6h7 h6h7
1150|P3|c4a4|8/8/P7/1K6/R7/6pk/8/r7 b - -|a1a4 b5a4 g3g2 a4b4 g2g1q
1150|Pq1|c3c4|8/p7/4p3/1p2P1pk/1PPK4/7P/8/8 b - -|b5c4 d4c4 h5h4 c4c5 h4h3 c5d6 g5g4 d6e6 g4g3 e6f7 g3g2 e5e6 g2g1q
1150|Pq1|d6d5|8/8/1p2p3/3k4/PK3P2/8/8/8 w - -|b4b5 d5e4 b5b6 e4f4 a4a5 e6e5 a5a6 e5e4 a6a7 e4e3 a7a8q
1150|v4|d3f5|8/8/p1pb1k1p/1p3Bp1/1P1P2K1/2P4P/1P6/8 b - -|h6h5 g4f3 f6f5
1150|xf|c3c8|Q1q3k1/5pp1/7p/8/8/1n5P/2r2PP1/3R2K1 w - -|d1d8 c8d8 a8d8
1151|M7|g5f4|r5rk/1p6/p7/4q3/5pRp/8/PPP5/2K3R1 w - -|g4h4 e5h5 h4h5
1151|MhC7|d4f6|4Rrk1/p1p3pp/3r1Q2/8/2P5/P7/1P3PPP/3R2K1 b - -|d6d1 e8e1 d1e1
1151|M|d4d3|8/8/5R2/6p1/p1r3R1/p1npp3/P3k2P/6K1 w - -|g4g2 e2d1 f6f1
1151|afs|f8c8|r1r3k1/4qp1p/p1QNb1pP/4b3/1p3pP1/3R4/PpP1B3/1K1R4 w - -|d6c8 a8c8 c6c8 e6c8 d3d8 e7f8 d8f8 g8f8 d1d8 f8e7 d8c8
1151|g|e1g1|r1b2r2/ppp1k1pp/2np1nq1/2b1p1N1/4P3/1BNPB3/PPP2PPP/R2Q1RK1 b - -|c5e3 f2e3 g6g5
1152|3|g5f4|R7/5k2/8/7P/5K2/5p2/6r1/8 b - -|f3f2 a8a1 g2g1
1152|3|g5g6|5k2/1R6/2p3P1/p4P2/1P4K1/1r6/8/8 b - -|b3b4 b7b4 a5b4 g4g5 b4b3
1152|MH|d8e7|Q7/p1pnkpp1/1p2p3/4N3/3P3q/2P1b2r/PP2B1K1/5R2 w - -|f1f7 e7d6 f7d7
1152|Mks|d8d2|6k1/ppp2Npp/6q1/4p3/2n1P3/2P4P/P2r1QP1/5RK1 w - -|f7h6 g7h6 f2f8
1152|Mv|g1f3|r5k1/5ppp/n2B4/1p6/8/P3pNP1/qPQ1P2P/2K4R b - -|a2a1 c2b1 a8c8 d6c5 c8c5 c1d1 a1b1
1152|PqD1|f7f6|8/8/5p2/4k1K1/7P/8/8/8 w - -|g5g6 f6f5 h4h5 e5e4 h5h6 f5f4 h6h7 f4f3 h7h8q
1152|f|d6e5|1k1r2nr/p1qb4/Bpp1pp2/4b1pp/3N4/2N2Q2/PPP2PPP/3R1RK1 w - -|d4c6 c7c6 f3c6 d7c6 d1d8
1152|qD3|g4g3|8/8/8/2p5/8/1kr3R1/4KP2/8 b - -|c3g3 f2g3 c5c4 g3g4 c4c3 g4g5 c3c2 e2d2 b3b2
1153|Ms|g2h3|r4rk1/ppp2p2/2npb1pp/4P3/1PP5/P1KQ1N1q/2B4P/6R1 w - -|g1g6 f7g6 d3g6 g8h8 g6h7
1153|Mv|f1f3|5r2/1Rb1rpk1/p6p/2N5/3P2n1/P1P2R2/B5P1/6K1 b - -|e7e1 f3f1 c7h2 g1h1 e1f1
1153|M|e5e6|7r/2Q5/p1p1kp2/6p1/6Pq/8/P7/3B2K1 w - -|d1b3
1153|P1|a7a5|8/7p/1p4p1/p7/1k1K1PP1/8/8/8 w - -|f4f5 g6f5 g4f5 a5a4 f5f6 a4a3 f6f7 a3a2 f7f8q
1153|P1|b4a4|8/5p2/1p3Pp1/pP2K1Pp/k6P/8/8/8 w - -|e5d6 a4b5 d6e7 a5a4 e7f7 a4a3 f7g6 a3a2 f6f7 a2a1q f7f8q
1153|P3|d5f5|8/8/1k6/5RK1/4p2P/P4r2/8/8 b - -|f3f5 g5f5 e4e3 h4h5 e3e2 h5h6 e2e1q
1153|Pq3|f5f6|6k1/8/p1r2RK1/1p4P1/7P/8/8/8 b - -|c6f6 g5f6 b5b4 h4h5 b4b3 h5h6 b3b2 h6h7 g8h8 f6f7 b2b1q
1153|afrs|e2d3|4rbnr/1ppk1ppp/p7/2P5/3n4/3QB3/PN4PP/R3K2R b KQ -|e8e3 d3e3 d4c2 e1d2 c2e3
1153|c|e3d4|r2q2k1/ppbb1p1p/2p3pB/8/3Q1P2/2N5/PPB3PP/3R2K1 b - -|c7b6 g1f1 b6d4
1153|xf|c4d5|3k2r1/p3n1p1/1p2R2p/3q4/P7/8/5PPP/3Q2K1 w - -|e6d6 d5d6 d1d6
1154|Mas|d6d5|4r3/p1p2p1k/1pq1r1pp/3p1p2/5P1Q/2B2R2/PPP4P/5RK1 w - -|h4h6 h7h6 f3h3
1154|M|c7c8|2kr3r/1p3ppp/2p3b1/Q1N1P3/1PPP4/P7/3KBP1P/q7 w - -|a5a8 c8c7 a8b7
1154|P3|e4e5|8/8/8/4K1R1/7p/5P1k/8/r7 b - -|a1a5 e5f6 a5g5 f6g5 h3g3 f3f4 h4h3 f4f5 h3h2 f5f6 h2h1q
1154|Pq1|d4d3|8/1p6/5pp1/p7/P3PK1P/1P1k4/8/8 w - -|e4e5 f6e5 f4e5 d3c3 e5f6 c3b3 f6g6 b3a4 h4h5 b7b5 h5h6 b5b4 h6h7 b4b3 h7h8q
1154|P|a7g7|7k/6rp/Pp3p2/1p1R4/1P1P1KP1/2Pr4/2n5/8 w - -|d5d8 g7g8 d8g8 h8g8 a6a7 d3c3 a7a8q
1154|gf|d1c3|1rr2bk1/1b3ppp/5n2/3pnN2/1P1Qp3/P1N1P1PP/8/R4BKR b - -|e5f3 g1f2 f3d4 f5d4 c8c3
1154||d7d6|8/1p6/p1kr1Q2/3p4/2p3qr/2P5/PP2R3/1K2R3 w - -|e2e6 g4e6 e1e6 h4h1 b1c2 d6e6 f6e6
1155|M6|d5b5|8/5pk1/8/1Q2P3/1P6/8/2q2PP1/5K2 b - -|c2d1
1155|M7|b7b8q|1QK5/7r/2k5/8/8/8/8/8 b - -|h7h8
1155|M7|g3d3|6k1/5pP1/3p4/p7/2PK4/3R4/1P2qP2/1R6 b - -|e2e5
1155|MidU|h2g3|rnbqk2r/ppp2p1p/3b4/8/3P2p1/6P1/PPP1P1N1/RNBQKB1R b KQkq -|d6g3 e1d2 d8d4
1156|2fr|h3g4|r4r1k/p2q2bB/1p1p3p/nPpP4/6bN/P2Q4/4RPP1/5RK1 w - -|h4g6 h8h7 g6f8 h7g8 f8d7
1156|a|c8c7|3k1r2/1Rr1pB2/8/p1p4P/3b4/P7/1pP5/1K3R2 w - -|b7b8 c7c8 b8c8 d8c8 f7e6 c8c7 f1f8
1157|Mxs|b3a4|7k/4pR1p/p2pP3/2pP4/KpPbB3/6rP/PP2Q3/2q5 b - -|g3a3 b2a3 c1a3
1157|d3|g4g5|8/8/1R6/6P1/rp5K/5k2/P7/8 b - -|b4b3 h4h5 b3a2
1157|g|a1c1|5rk1/1p3ppp/1nnr4/4p3/p5b1/P3PN2/BP1B1PPP/2R2RK1 b - -|g4f3 g2f3 d6d2
1157|vcDr|d4b2|2Qbk3/6pp/1N1p4/2p5/5P2/1P1p2P1/1q4KP/8 w - -|g2h3 b2b3 c8d7 e8f8 d7d8
1158|MH|f8e7|7R/pp2kp2/1r1b1Np1/5pP1/8/4PK2/PP6/8 w - -|h8e8
1158|ML|g3h4|R7/8/1Np5/pp2pBn1/4Pn1K/kP3P2/P5r1/8 b - -|g5f3
1158|Ms|f6h5|2rqr3/5ppk/p6p/5N1n/2ppP2P/P4P2/2PQ1P2/R4KR1 w - -|g1g7 h5g7 d2h6 h7g8 h6g7
1158|M|e5d4|rnbq2nr/ppp1b1pp/4k3/7Q/3pP3/8/PPP2PPP/RNB1K2R w KQ -|h5f5 e6d6 f5d5
1158|M|f2h2|3b2k1/3Q1pp1/3p1q1p/p3p3/1p1nB2N/1P2R1P1/Pr5r/3R2K1 w - -|d7e8
1158|P3|f2f5|5R2/6p1/1P4kp/2P2r2/8/7P/2r3PK/8 w - -|f8f5 g6f5 b6b7 c2b2 c5c6 f5e6 c6c7 b2b7 c7c8q
1158|Pq1|a7a5|8/8/8/p2pK1kp/P4p2/2P2P1P/8/8 w - -|e5d5 g5h4 c3c4 h4h3 c4c5 h5h4 c5c6 h3g2 c6c7 h4h3 c7c8q
1159|MPC|c2c1|2r4k/4P1pp/8/Q2p1p2/3Pp3/8/5qPP/2r3RK w - -|a5d8 c8d8 e7d8q
1159|MvsC|a6h6|5rk1/p1p2q2/7Q/8/3p2p1/P5P1/3N2PP/5NK1 b - -|f7f2 g1h1 f2f1 d2f1 f8f1
1159|M|h3f2|8/7R/6p1/8/8/6k1/r4N2/6K1 b - -|a2a1 f2d1 a1d1
1159|Pq1|f5f4|8/5p2/1K6/8/5kp1/P7/6P1/8 w - -|a3a4 f4g3 a4a5 g3g2 a5a6 g4g3 a6a7 g2f2 a7a8q g3g2 a8a2
1159|f|e5d5|5r1k/ppp5/8/3R1pBb/q4P2/2P4P/1P3QK1/8 b - -|a4e4 g2g3 e4d5 f2d4 d5d4
1159|z1|b2b3|8/8/1p3p2/1k1p1P1p/p2P3P/PPK5/8/8 b - -|a4b3 c3b3 b5a5 a3a4 b6b5 a4b5 a5b5
1159||g8h7|5r2/1Q3p1k/3p1PRp/2pP4/4r3/7P/1P4P1/4qNK1 w - -|g6g7 h7h8 g7f7 f8f7 b7f7 e1f1 g1f1
1160|MW|c4c8|2R1r2k/r5p1/7p/qP3Q2/3P1P2/1KR4P/1P6/8 b - -|a5a4
1160|e6|f1e1|2Q5/p4p1k/4p1pp/4P3/7P/5q2/P7/1Q2K3 b - -|f3h1 e1e2 h1b1
1160|ea|f7e7|r4r2/ppp1k3/3pp3/4p1pR/3nP1P1/3P4/PPP3PK/5R2 w - -|h5h7 e7e8 f1f8 e8f8 h7h8 f8e7 h8a8
1160|fh|e5c6|3r1rk1/p1p2pp1/PpN1p3/8/2PP1R2/2n5/4BP1P/2KR4 b - -|c3e2 c1d2 e2f4 c6d8 f8d8
1160|f|h7c7|3r2k1/1RR5/6p1/5p2/8/1pb4P/5PP1/6K1 b - -|d8d1 g1h2 c3e5 g2g3 e5c7
1160|qD1|g5f6|8/7p/4kP2/p1p1p3/2P1K2P/1P6/P7/8 b - -|e6f6 e4d5 f6f5 d5c5 e5e4 c5d4 f5f4
1161|ME|g8f8|3rrk2/1p1bqpp1/p4n2/3p1PN1/3pp2Q/7R/PPP3PP/R5K1 w - -|h4h8 f6g8 g5h7
1161|afs7|f7f5|8/6p1/R6p/1R3p1k/8/7P/5qPK/8 w - -|b5f5 f2f5 g2g4 h5h4 g4f5
1161|c|d2f4|5r1k/6pp/1p4r1/p2q4/1P1p1Q2/P2P1PP1/4P1K1/2R1R3 b - -|f8f4 c1c8 d5g8
1161|c|f7e6|3r1qk1/7p/4pPb1/3p2Q1/8/8/5R2/6K1 w - -|f6f7 f8f7 f2f7 g8f7 g5d8
1161|h|b7e4|3r2k1/2qrbppp/p3p3/2p1p1P1/4b2P/2PP1N2/P1Q2PB1/1R1R2K1 w - -|d3e4 d7d1 b1d1 d8d1 c2d1
1161|i|c1c3|1r6/p1k5/3pp3/6p1/2r1p2p/P1R1P3/4KPPP/1N5R b - -|b8b2 e2d1 b2b1
1161|kD|b8b6|3k3r/p1q1pp1p/Qr1p1bp1/3P4/8/8/P4PPP/2R2RK1 w - -|c1c7 b6a6 f1c1
1161|z1|d7c6|8/8/2k1pp1p/2P5/1pK2PPp/7P/8/8 w - -|c4b4 e6e5 f4e5 f6e5 b4c4 e5e4 c4d4 e4e3 d4e3
1162|D1|h4h5|8/8/1p2p3/p1p2k1P/8/1PP3K1/P7/8 b - -|f5g5 g3f3 g5h5 f3f4 h5g6 f4e5 g6f7
1162|Pq1|f6g6|8/1p6/6Kp/P5p1/k5P1/5P1P/8/8 b - -|a4a5 g6h6 b7b5 h6g5 b5b4 f3f4 b4b3 f4f5 b3b2 f5f6 b2b1q
1162|g|d2c1|6k1/4bp2/2R1p2p/p1N3p1/Pp1r2n1/1P1N4/7P/2B3K1 b - -|e7c5 c6c5 d4d3
1162|h5|c5a6|4k3/2n5/N5p1/Pp2K2p/1P3P1P/5P2/8/8 b - -|c7a6 e5d6 a6b4 d6c5 b4d3
1163|1|f7f5|8/3k4/K7/1p3p2/2p5/P1P5/1P6/8 w - -|a6b5 f5f4 b5c4 f4f3 c4d3 f3f2 d3e2 f2f1q e2f1
1163|4|e5g3|8/8/5p2/p7/PpB1K1Pp/1Pk3bP/8/8 w - -|e4f5 g3f2 f5f6
1163|ML|e3d3|5rk1/ppp2p1R/8/3N2p1/3n4/3q4/PPP5/5R1K w - -|d5f6
1163|MvfL|f6g4|3r4/pp2bpk1/2p1p1p1/2PrN2p/1P1P1QnP/P2R2Pq/5P2/5RK1 w - -|f4f7 g7h8 e5g6
1163|M|e8e7|5r2/4kpQ1/4p2P/1B1pP3/3p1P2/2q5/1pb1K1P1/1R6 w - -|g7f6
1163|Pq3|e2e4|8/8/4p3/4k1K1/4r1R1/7P/8/8 w - -|g4e4 e5e4 h3h4 e6e5 h4h5 e4d3 h5h6 e5e4 h6h7 e4e3 h7h8q
1163|p|c7c5|r4rk1/5p1p/p3p1n1/1pp3Np/1Pq2P2/P1N1P3/1Q1P2P1/2KR4 w - -|d2d3 c4c3 b2c3
1164|1|e4f4|8/7p/4K1pP/6P1/5k2/8/8/8 w - -|e6f6 f4g4 f6g7 g4g5 g7h7 g5f6 h7g8
1164|MsC|f4e5|3Q4/6p1/2r3q1/4P2p/6kP/6P1/PPP5/1K1R4 b - -|g6c2 b1a1 c2c1 d1c1 c6c1
1164|P1|e6e5|8/4Kpp1/6p1/1k1pp1P1/3P4/7P/8/8 w - -|d4e5 d5d4 e7f7 d4d3 e5e6 d3d2 e6e7 d2d1q e7e8q
1164|d|c4d3|1r4k1/q3p2p/3pP1p1/p1pP1p2/4rP2/3B3P/P1QB2P1/2R3K1 b - -|c5c4 g1h2 c4d3
1164|d|f4g5|2bq1rk1/2p2ppp/p4r2/1p4Q1/4P3/1B1P2P1/PPP4P/R4RK1 b - -|f6f1 a1f1 d8g5
1164|e|e1d1|3r2k1/3q2p1/2p4p/1p2Q3/1Pb5/6P1/6PP/R2R2K1 b - -|d7d1 a1d1 d8d1 g1f2 d1f1 f2e3 f1e1 e3d4 e1e5
1164|iers|f7f5|5rk1/1p5q/p3p2p/3p1pp1/6R1/3r1PR1/PQ3PK1/8 w - -|g4g5 h6g5 g3g5 g8f7 b2b7 f7f6 b7h7 f6g5 h7g7
1164|m|e3h6|3r4/1k3p2/p1p1q2Q/1p2p3/1Pn1P3/P1P4P/5PP1/R1B3K1 b - -|d8d1 g1h2 e6h6 c1h6 d1a1
1164|zPqD1|f5e4|8/8/5pp1/8/4kP1P/6K1/8/8 w - -|g3g4 f6f5 g4g5 e4e3 g5g6 e3f4 h4h5 f4g4 h5h6 f5f4 h6h7 f4f3 h7h8q
1165|MxO|e6f6|5rk1/p3R1p1/1p3R2/1Pp5/P2p2p1/3b2Q1/5rPP/6K1 b - -|f2f1 f6f1 f8f1
1165|M|f1f2|1r5k/p5p1/2pQ3p/B7/3P4/5qP1/P4R1P/6K1 b - -|b8b1 a5e1 b1e1 f2f1 e1f1
1165|e6|d5e4|6Q1/5K2/8/8/4k3/8/8/7q w - -|g8a8 e4e5 a8h1
1165|g|e3c2|r4rk1/p2n1ppb/3qp2p/8/Q2B4/8/PPN2PPP/R3R1K1 b - -|h7c2 a4c2 d6d4
1165|kd|h7g5|r1q5/1pp2pk1/1p1p2p1/6n1/4PRr1/2P3B1/PP4Q1/R5K1 w - -|f4g4 c8g4 g3e5 d6e5 g2g4
1165|z1|f7g7|8/6k1/p1p1p1p1/P1PpPp2/5P1K/2P3P1/8/8 w - -|h4g5 g7f7 g5h6 f7g8 h6g6
1166|MxsC|d8d7|6k1/rq1r1ppp/p7/1p4Q1/2p5/P5P1/1P3P1P/3R2K1 w - -|g5d8 d7d8 d1d8
1166|h|b5e2|3r3r/p3bpkp/6p1/8/4Q1bq/2P1B3/PP2BPPP/R4RK1 b - -|g4e2 e4h4 e7h4
1166|q1|c6c7|8/2K4p/kp4p1/5pP1/P4P1P/8/8/8 b - -|a6a5 c7d6 a5a4 d6e6 b6b5 e6f7 b5b4 f7g7 b4b3 g7h7 b3b2
1167|Ds|e5e4|3Q4/5pkp/4p1pr/P7/3bq3/6P1/2R1BPKP/8 w - -|e2f3 e4c2 d8d4 e6e5 d4e5
1167|Mas|g8g7|3Q4/2p2rkp/1p1p2p1/3Ppp2/8/P1qnP3/P7/1K2R2R w - -|h1h7 g7h7 e1h1 h7g7 d8h8
1167|Mas|g8h7|2r1r3/p4p1k/1p2bBpp/q2pPp2/3P4/1R2Q3/P4PPP/5RK1 w - -|e3h6 h7h6 b3h3
1167|M|a1f1|4k3/ppp4p/6pb/4p3/2P1B3/3K4/Pq6/5RQ1 b - -|b2d2
1167|M|d8f6|r1b4k/1p3Qpp/p1p2q1B/8/3pB3/2P5/PP4PP/6K1 w - -|f7e8 f6f8 e8f8
1167|Pq1|e6e5|8/7p/8/pK2kp2/1p6/7P/P5P1/8 w - -|b5a5 b4b3 a2b3 e5f4 b3b4 f4g3 b4b5 f5f4 b5b6 g3g2 b6b7 f4f3 b7b8q
1167|Pqs1|e5f6|8/8/5Kp1/kp3p1p/5P1P/P5P1/8/8 b - -|a5a4 f6g6 a4a3 g6h5 b5b4 g3g4 b4b3 g4f5 b3b2 f5f6 b2b1q
1167|f|f8b4|rnbqk2r/ppp2ppp/8/3Pp3/1bp1P3/2N1P3/PP4PP/R2QKBNR w KQkq -|d1a4 b8d7 a4b4
1167|gc|d2c3|7r/3n1kpp/p1NP1p2/4p3/1P2P3/P1K2P2/6PP/7R b - -|h8c8 b4b5 a6b5 c3b4 c8c6
1167|qh|f3e2|8/8/5k1p/4pP2/P3B3/4P2P/3nK3/8 b - -|d2e4 a4a5 e4c5 a5a6 c5a6
1168|1|f4g5|8/8/p5p1/1pPkP1K1/8/P1P5/8/8 b - -|d5e5 c5c6 e5d6 c6c7 d6c7
1168|M7|c7c8q|1RQ5/8/1P5k/7p/2r4P/6p1/1r4P1/6RK b - -|c4h4 c8h3 h4h3 g2h3 b2h2
1168|Mdr|d7e6|2r4r/p4ppp/4k3/8/4K3/5P2/Pb3P1P/3RR3 w - -|e4f4 b2e5 e1e5 e6f6 d1d6
1168|MsC|f3a8|Q3R3/2kn4/pp5p/2q2rp1/2P5/P7/1P3PPP/4R1K1 b - -|c5f2 g1h1 f2f1 e1f1 f5f1
1168|MxsC|a1a5|r2r2k1/5p1p/5q2/RRpP2p1/2P2p2/1P6/2PQ1PPP/6K1 b - -|f6a1 a5a1 a8a1 d2c1 a1c1
1168|M|g5h6|1r1qn1k1/3b3p/2np2Pb/2p1p2P/1pP1P3/pP1P2N1/P3N1B1/R4QK1 w - -|f1f7 g8h8 f7h7
1168|P1|f5e4|8/2p5/4p3/1PK5/4k3/6P1/8/8 w - -|c5c6 e4f3 c6c7 e6e5 b5b6 e5e4 b6b7 e4e3 b7b8q
1168|P3|c7c5|8/1r6/8/pkp3P1/8/2R5/6PK/8 w - -|c3b3 b5a6 b3b7 a6b7 g5g6 c5c4 g6g7 c4c3 g7g8q
1168|f|f2g3|6r1/1k3p2/p3p3/1pp1Pn2/3p2rP/PP1P1NPK/2P3R1/R7 b - -|g4g3 g2g3 g8g3
1168|m|e3e7|8/pp2R3/2p2k1N/6p1/3r4/P6P/1P4P1/7K b - -|d4d1 h1h2 f6e7
1168|v4|c2f5|8/8/1p3k1p/5B2/Pb1P1K2/2p5/5P1P/8 b - -|b4d6 f4f3 f6f5
1169|D4|h7h5|8/2b5/2Pk4/PK5p/8/7P/8/8 w - -|a5a6 c7b8 b5b6
1169|M|c5c7|8/2r3kp/3p2p1/4p3/7q/1P3Q2/P1P5/1K3R2 w - -|f3f8
1169|M|e5d4|r1b1r1k1/pp1q1ppp/8/P1pP3Q/3b4/2NB4/1P3RPP/4R1K1 w - -|h5h7 g8f8 h7h8
1169|M|f8h6|r2qr1k1/pppb1p1p/2n1p1pb/3n2N1/3PN3/2PB1Q2/PP3PPP/R3R1K1 w - -|f3f7 g8h8 f7h7
1169|q4|e3e2|8/p6p/Kp4p1/8/P7/7P/4kpB1/8 w - -|a6a7 g6g5 a7b6 f2f1r g2f1 e2f1 a4a5 h7h5 a5a6
1170|D3|f1f2|8/8/p2r4/1p6/1P6/2P5/1Pk2R1K/8 b - -|d6d2 f2d2 c2d2 h2g3 d2c2 g3f4 c2b2 f4e3 b2c3
1170|MPr|c3c4|8/6R1/B1p4p/4Np2/PPPPn2k/5pb1/8/5K2 b - -|e4d2 f1g1 f3f2 g1g2 f2f1q
1170|MU|d4c5|Q4bk1/7p/4p1p1/2Bp4/5Pp1/1P2P1K1/P3q2P/8 b - -|e2f3 g3h4 f3h3 h4g5 h3h5 g5f6 h5f5
1170|MU|h1e1|r3k2r/5p2/p3p1pb/1bBp4/1PpP1q2/Q1P2B1P/P5P1/2RKR3 b kq -|f4d2
1170|Ms|h5f3|2kr3r/pp4pp/2nB1p2/4p3/4Pn2/5b2/PQ3PP1/2R3K1 w - -|c1c6 b7c6 b2b8 c8d7 b8c7 d7e8 c7e7
1170|ad|c6d4|r3k1nr/pp1bppbp/3p2p1/qB2P3/3n4/1QN5/PP1B1PPP/R3K1NR w KQkq -|b5d7 e8d7 b3b7
1170|c|d5f4|r4rk1/1pp3p1/p1nbq2p/4p3/4Pn2/P5N1/1PQ1BPPP/R1B1K2R w KQ -|e2c4 e6c4 c2c4
1170|gea|d8d7|2k4r/pp1rR1b1/3p2p1/2pP3p/8/2P4P/P1P2PP1/1R4K1 w - -|e7d7 c8d7 b1b7 d7c8 b7g7
1170|r4|e7f6|8/p6K/1b3k1p/1P6/3p2P1/3B4/8/8 w - -|h7h6 b6c5 g4g5 f6e5 g5g6
1170|v4|d3c2|8/4k3/6p1/4p2p/4P2P/pbP2P2/2B3P1/1K6 b - -|a3a2 b1a1 b3c2
1170|v|h2h3|2r5/p5kp/1p3qp1/3pR3/3P4/P2Q3P/1P4P1/6K1 b - -|c8c1 g1h2 f6f4 d3g3 c1h1 h2h1 f4g3
1170||d5e5|2r3k1/p5qp/1p2p1p1/4r3/8/3R4/P2Q1PPP/4R1K1 w - -|d3d8 c8d8 d2d8 g7f8 d8f8 g8f8 e1e5
1171|Ms|d1d7|1r3r1k/p1pRp2p/4Q1p1/2q5/8/2P5/P1P2PPP/5RK1 b - -|c5f2 f1f2 b8b1 d7d1 b1d1 e6e1 d1e1 f2f1 e1f1
1171|gacf|a1d1|r5k1/p7/1p2p1p1/1Pb4p/P3pB2/1P1nP2P/6P1/3R1RK1 b - -|d3f4 f1f4 c5e3 g1f1 e3f4
1171|i|h8g8|r5r1/p2pk2p/b1pN1p2/1p6/8/1B2PK2/P4PPP/3R4 w - -|d6f5 e7d8 b3g8
1171|p|a5a2|r1b2rk1/pp2pp1p/3p2p1/3P4/2P1P3/2Q5/q4PPP/2R1KB1R w K -|c1a1 a2a1 c3a1
1172|M2sE|h1g1|5Q2/p6k/1qp3pp/3p4/1P6/P4P2/5nPP/5RK1 b - -|f2h3 g1h1 b6g1 f1g1 h3f2
1172|M6|g6h5|6Q1/8/p7/P1P3pk/5p1p/7P/5qPK/8 w - -|g8h7
1172|Mh|d1d7|2kr4/pp1R1pp1/2p1p3/q3P2p/5PnP/1Q4N1/PPP3P1/1K2R3 b - -|a5e1 d7d1 e1d1
1172|Mks|b7c8|r1b2r1k/6pp/1b3p2/p1p5/R2p1PQN/1B1Pq3/1PP3PP/5R1K w - -|h4g6 h7g6 g4h4
1172|afr|b1g1|1r6/1p3Pk1/2p5/4p3/2P1BnrP/8/P4R1K/6R1 b - -|g4g1 h2g1 f4h3 g1g2 h3f2
1172|im|f2f7|2kr4/p3qQp1/N1p5/4p3/4P1r1/3P2P1/PPP5/R4RK1 b - -|g4g3 g1f2 e7f7
1172|i|b6c5|1r4r1/p4kp1/B1N1p1np/2qpP3/8/8/4QPPP/5RK1 w - -|e2f3 f7e8 c6b8
1173|5|c4d6|3k4/1K4p1/2PN4/3n2p1/8/1p3P1P/6P1/8 b - -|b3b2 c6c7 d5c7
1173|Md|d1d5|2r1r1k1/pp3pbp/8/1q1RnQB1/8/2P3P1/P4PBP/4R1K1 b - -|e5f3 g2f3 e8e1 g1g2 b5f1
1173|MsO|e5b5|2r4r/p5p1/3k2B1/1R5P/3P4/bPq1P3/P3Q3/1K1R4 b - -|c3c1 d1c1 c8c1
1173|M|c7d6|8/5pk1/p2q1r1p/r7/4Q3/3B3P/5PP1/4R1K1 w - -|e4h7 g7f8 h7h8
1173|P4|d5f3|8/8/1BPb4/1K6/8/2P2Bk1/2P4p/8 b - -|g3f3 c6c7 d6c7 b6c7 h2h1q
1173|ir|g7e5|2kr3r/p2qp3/1p1p2p1/2p1b1Pn/N7/3PBQ2/PPP5/2KR3R w - -|f3a8 c8c7 a8a7 c7c6 a7b6
1173|x|a6d6|5rk1/1p1q1pbp/3r2p1/1Q3p2/8/4PN1P/5PP1/1R1R2K1 w - -|b5d7 d6d7 d1d7
1174|1|g6g5|8/8/4p2p/1p1k1pp1/1P1P1P2/3K2PP/8/8 w - -|f4g5 h6g5 h3h4
1174|Mf|f5e6|4r2k/1b5p/1pq1P3/p1p1p1p1/P1P3N1/3P1PP1/2P3K1/R1Q4R b - -|c6f3 g2h3 f3g2
1174|Mf|f8f3|r1bq3k/pppnp1b1/3nB1Q1/6p1/8/5rPP/PPP2P2/R4RK1 w - -|g6h5 g7h6 h5h6
1174|Mh|f3h4|4rrk1/ppqn2pp/2pb1np1/3p2N1/3P3N/2P4P/PPQ2PP1/R1B1R1K1 b - -|e8e1
1174|MvfU|e2c4|3r4/p5k1/3q1pp1/8/2Q4p/2P1PK1P/PP4P1/4R3 b - -|d6g3 f3e2 g3g2
1174|M|f7f8|r4kr1/ppbQ2p1/7p/4p2q/2PnPp2/5P1P/PP1B1P1K/R4R2 w - -|d2b4 c7d6 b4d6
1174|PDs|a2c2|8/5k2/K4p1p/P4P1P/1pp5/2b5/2R5/8 b - -|b4b3 c2c3 b3b2 c3c4 b2b1q c4c7 f7e8
1175|MO|d5e7|6k1/p3n2p/2R3pB/5p2/1p5r/3R4/P3r1P1/6K1 w - -|d3d8 g8f7 d8f8
1175|Mfs|d7e6|rn1q1rk1/pb2bp2/1p2p1p1/4B2n/3P4/2P5/PPQN1P1P/R3K1R1 w Q -|g1g6 f7g6 c2g6 h5g7 g6g7
1175|MhC|d5e3|r3k2r/p2qpp1p/p5p1/8/3Q1P2/P1P1n3/6PP/R4RK1 w kq -|d4h8
1175|Mmks|f7g6|r3r1k1/pppnb1pb/2n3p1/2P5/7N/P1N1B3/1P2BP2/2R1K2R w K -|e2c4 g8f8 h4g6 h7g6 h1h8
1175|M|d3c2|3r3r/1kp2p2/1p3q1p/1Nb1p3/Q1P3p1/5b2/PPp1NP1P/2K3R1 w - -|a4a7 b7c8 a7c7
1175|M|f4h6|6k1/Q6p/1p3qpB/4p3/3b4/6P1/PP3P1P/R5K1 b - -|f6f2 g1h1 f2f3
1175|P1|f2f4|8/8/8/4p3/2KpPP2/3P4/3k4/8 b - -|e5f4 e4e5 f4f3 e5e6 f3f2 e6e7 f2f1q e7e8q f1d3
1175|Ps|h6g4|8/6k1/8/pp3KP1/3b2N1/1P6/8/8 b - -|a5a4 b3a4 b5a4 f5e4 a4a3 e4d4 a3a2 g4e3 a2a1q
1175|af|d1d3|1k6/pp4p1/2n1p2p/8/3P4/1r1RK1P1/1PR4P/8 b - -|b3d3 e3d3 c6b4 d3e4 b4c2
1175|df|a1d1|N1b3kb/pp3p1p/2p3pB/3qn3/8/2P3P1/PP3P1P/3RQ1K1 b - -|e5f3 g1h1 f3e1 d1d5 c6d5
1175|p|a4b3|1r4k1/3n1ppp/Bp2b3/4p3/3pP3/1q3PP1/1B1Q3P/R5K1 w - -|a1a3 b3a3 b2a3
1175|p|e8c8|2kr2r1/ppqb1ppp/1np1pn2/8/3P4/1BP2Q2/PP4RP/RNB3K1 w - -|c1f4 c7f4 f3f4
1175||h3h2|4b3/3Rq1k1/pp5r/4Np2/2P1pPp1/1P6/P5Qr/3R3K w - -|g2h2 h6h2 h1h2 e8d7 d1d7 e7d7 e5d7
1176|d|f2f4|Q4b1r/1pk2ppp/1pp1q3/4p1B1/5P2/8/PPP3PP/3R1RK1 b - -|f8c5 g1h1 h8a8
1176|f|f2f3|rn3rk1/1b3ppp/p1qp4/6B1/8/2PB1P2/2P3PP/R2Q1RK1 b - -|c6c5 g1h1 c5g5
1176|m|f5d3|r4rk1/pp2ppBp/6p1/8/8/3b4/PPP2PPP/RN4K1 w - -|g7f8 g8f8 c2d3
1176|qD|e4f5|8/5k2/8/3pKb1p/3P1P2/8/8/8 w - -|e5f5 h5h4 f5g4 f7g6 g4h4 g6f5 h4g3 f5e4 g3g4 e4d4 f4f5 d4e5 g4g5
1177|D3|e8e6|8/5pkp/pp1Rr1p1/2p5/2P1P1P1/4K3/PP5P/8 w - -|d6e6 f7e6 e3f4
1177|MH|b3b2|7k/6p1/7p/2P1b3/1P1N2p1/P1B1P1Pn/1R3r1P/7K b - -|f2f1 h1g2 f1g1
1177|MH|f2e3|1k6/1pp3Q1/p7/4p3/4Pn2/PBP1KP2/1P5r/3R3r b - -|h2e2
1177|Mf|a5c6|8/p2rppk1/1bN1b1p1/4P2p/5P2/P4BP1/7P/3R3K b - -|d7d1 f3d1 e6d5 d1f3 d5f3
1177|M|f8f7|6k1/1p2Rr1p/3p1Qp1/8/8/1q5P/5PP1/6K1 w - -|e7e8 f7f8 e8f8
1177|Pq1|d5c5|8/5p2/p4k2/1pK5/1P2P3/P7/8/8 b - -|f6e5 c5b6 e5e4 b6a6 f7f5 a6b5 f5f4 b5c5 f4f3 b4b5 f3f2 b5b6 f2f1q
1177|g|c1d2|rnb1k2r/p4pp1/2p1pn1p/q7/Bb1P4/2N2N2/PPPB1PPP/R2QK2R b KQkq -|b4c3 d2c3 a5a4
1177|ie|d2c3|8/1R4pk/4p3/3p4/3PbPPp/2K1Q3/6q1/1R6 b - -|g2c2 c3b4 c2b1 b4c5 b1b7
1178|6|e1e4|6k1/7p/6p1/8/qP2Q3/2Pp3P/3K2P1/8 b - -|a4c2 d2e3 c2e2 e3d4 e2e4 d4e4 d3d2
1178|M2f|e8g7|r4r1k/1b3pn1/p3pb1P/4q3/1p1NB3/4B3/PPP5/2K3RR w - -|h6g7 h8g8 e4h7
1178|MA|h2h3|2kr4/ppp2p2/6p1/5R2/3PN3/1P2n1PK/PB6/R7 b - -|d8h8 f5h5 h8h5
1178|MsC|d6e5|r5k1/pp4pp/2p3r1/3pb3/1PP5/P2q4/3B1QB1/R4RK1 w - -|f2f7 g8h8 f7f8 a8f8 f1f8
1178|M|e7f6|r2qrnk1/p1p2p2/1p2pb1Q/6N1/3P4/3B4/PPP3PP/R5K1 w - -|d3h7 f8h7 h6h7 g8f8 h7f7
1178|M|h5h6|4r3/ppp2Q1p/7k/6p1/8/P4PP1/4q2P/4nR1K w - -|f7f6 h6h5 g3g4 h5h4 f6h6
1178|Pq1|b5c4|8/8/1p5p/4K3/2k5/7P/5P2/8 w - -|f2f4 b6b5 f4f5 b5b4 f5f6 b4b3 f6f7 b3b2 f7f8q
1178|e|c6d4|2k4r/1pp3pp/8/2b1p2q/Q1BnPp2/5P1P/Pr3PP1/R4RK1 w - -|a4a8 c8d7 a8h8
1178|f3|c6d6|8/1p3p2/1p1r1kp1/3r3p/5P1P/4P3/PP2RK2/6R1 w - -|e3e4 d5d2 e4e5 f6g7 e5d6
1179|23|g8f7|3r4/5k1p/p2P2p1/Pp1PPr2/2p2p2/7P/6PK/R3R3 w - -|e5e6 f7e8 d6d7 d8d7 e6d7
1179|MH|c3d3|1R6/5qpk/5bNp/r4P2/6P1/3r4/3R1PKP/8 w - -|b8h8
1179|Pq6|b7b6|8/8/1q3Kp1/8/2QP2k1/8/8/8 w - -|c4e6 b6e6 f6e6 g6g5 d4d5 g4h3 d5d6 g5g4 d6d7 g4g3 d7d8q
1179|d|c6c5|1r2NR2/p4Kpk/7p/1ppp4/3n4/8/PPP4P/8 w - -|e8f6 g7f6 f8b8
1179|h|d2b4|1n3rk1/R4ppp/2p1b3/3n4/1BBN4/8/2P2PPP/6K1 b - -|d5b4 d4e6 f7e6 c4e6 g8h8
1179|v3|a5e5|8/8/8/4rkp1/p2K2Rp/P6P/6P1/8 w - -|g4g5 f5g5 d4e5
1180|1|e3d4|8/7p/4pp2/2k5/3P4/1K4P1/5P1P/8 b - -|c5d4 b3c2 d4e4 c2d1 e4f3
1180|2|h2h1|5r1k/1p3pp1/4p3/p3P3/4B3/RP3N1P/4QPP1/2q2n1K b - -|f1g3 h1h2 g3e2
1180|M2P|a6e2|1k5r/p1p3pp/1p6/8/P7/5PpP/4Qq2/1R2R2K b - -|g3g2 h1h2 g2g1q
1180|MxC|d2d3|3r2k1/p1p2pp1/np5p/4P3/1P2Q3/Pq1R4/5PPP/3R2K1 b - -|b3d1 d3d1 d8d1 e4e1 d1e1
1180|M|f8g8|3rn1rk/pp5p/2p2p1N/2b2P1q/4P3/6R1/P5PP/2R3NK w - -|g3g8
1180|c|a8e8|4rrk1/1p4pp/pqp1bb2/3pN3/3P1R2/1P4Q1/1PP1N1PP/5R1K w - -|f4f6 f8f6 f1f6
1180|f|d5c6|r1bq1r1k/p5bp/2Bp1np1/5p2/P1P2P2/2N3PP/1B1QP3/R4RK1 b - -|d8b6 g1h2 b6c6
1180|v|f6h5|4r1k1/5pp1/7p/1p4qn/p2R4/2PQ1P1P/PPB4K/8 w - -|d3h7 g8f8 h7h8 f8e7 d4e4 e7f6 h8e8
1181|eh|a8a6|1n2k2r/4pp1p/rRpp2p1/p1n5/5P2/2P2B2/5PPP/5RK1 w k -|b6b8 e8d7 b8h8
1300|4|d5c5|8/1p6/pPp2p1B/2k4P/4p3/3b4/3K4/8 w - -|h6e3 c5d6 h5h6
1300|Mas|a8c8|2rq1b1k/1b1p1Qpp/p4p2/1p3P2/3p4/3R3R/P5PP/6K1 w - -|h3h7 h8h7 d3h3
1300|Mkas|d8d2|5rk1/1b3ppp/pp6/4N2q/2p2P2/Q1P1RPP1/P2r3P/4R1K1 w - -|a3f8 g8f8 e5d7 d2d7 e3e8
1301|Mks|h7h8|3q1r1k/2p3b1/5NRp/2P5/1P1n4/3Q3P/5P1P/4K3 w - -|g6h6 g7h6 d3h7
1301|Mr|c7d6|r2q2r1/pp1b1k2/3p1bnB/8/3P4/2P4P/PPQ2PP1/R3R1K1 w - -|c2b3 d6d5 b3d5 d7e6 d5e6
1301|d|e6h3|r4r1k/1b2Q2p/pP4p1/4b3/4q3/7B/3B1PPP/1R3RK1 b - -|e5h2 g1h2 e4e7
1301|fh|e5e1|1r6/8/2Bk3b/7R/5Pp1/P5P1/K1Qr2P1/4R3 b - -|d2c2 a2a1 h6g7
1302|6|f8e8|4k3/6p1/5p2/3Q3P/p7/6P1/5P1K/q7 w - -|d5g8 e8d7 g8g7
1302|es|g5h6|5k2/Bp6/2p3pK/5p2/8/P4P2/2Q1n1PP/4q3 b - -|e1h4 h6g6 e2f4 g6f5 h4h7 f5f4 h7c2
1302|e|e2d3|2Rr2k1/1p1P1pp1/1p1Q4/5p2/5Pq1/P1PK4/6P1/8 b - -|g4d1 d3e3 d1d6 c8d8 g8h7
1303|3|g7g5|7k/8/5P2/4K1R1/r6p/8/8/8 b - -|a4a5 e5f4 a5g5 f6f7 h8g7 f7f8q g7f8 f4g5 h4h3 g5f4 h3h2
1303|D|c3d2|8/8/8/8/2B5/5kp1/3K1p2/2N5 b - -|g3g2 c4d5 f3g3 c1e2 g3h2 d5g2 h2g2
1303|M2sE|f3e2|2kr3r/pp3pp1/1qn5/1N1P3p/P1P2b2/1P6/1BQ1BnPP/R4RK1 b - -|f2h3 g1h1 b6g1 f1g1 h3f2
1303|Ms|f2e2|6rk/1QRb2rp/3p4/3Pp3/4Bp1q/P4P2/4R1PP/7K b - -|g7g2 e2g2 h4e1 g2g1 g8g1
1303|v|e4e1|2kr4/pp2bppp/8/2p1P3/5P2/2P4P/PP3KP1/R1BrR3 b - -|e7h4 g2g3 h4g3 f2g3 d1e1
1304|ML|h7g6|4nr1k/6p1/4b1p1/3p1NQ1/3Pq1P1/8/P1p4P/5RK1 w - -|g5h4 h8g8 f5e7
1304|Mas|c2e4|1k6/1pp5/p1q4r/5R2/3PQ1p1/2P3p1/PP2R1P1/6K1 b - -|h6h1 g1h1 c6h6 f5h5 h6h5 h1g1 h5h2 g1f1 h2h1
1304|Mas|d2f2|2R5/4Nppk/p3pb1p/2Q1p3/1p6/1P5P/P1P2rPK/5q2 w - -|c8h8 h7h8 c5c8 h8h7 c8g8
1304|Mf|f8c8|r1r3k1/p4p1p/b5pQ/3pP3/8/7R/Pp4PP/1q4BK w - -|h6h7 g8f8 h7h8 f8e7 h8f6 e7e8 h3h8 e8d7 f6d6
1304|c|d5d4|1k1r3r/pp3p2/4n1p1/2q1P2p/1N1p1P2/P4KP1/1Q2B2P/3R4 w - -|b4a6 b8a8 a6c5
1304|fD7|d3e2|8/8/8/4q1p1/8/R4P2/4kPKP/8 w - -|a3e3 e5e3 f2e3 e2e3 g2g3
1304|k3|h4h5|8/8/7K/5R1P/3k1P2/4pr2/8/8 b - -|e3e2 f5e5 f3e3 e5e3 d4e3
1304||f1d1|6k1/pp3pp1/6b1/4n2p/7q/1QP1PB1P/PP4P1/3R2K1 b - -|e5f3 g2f3 h4g3 g1f1 g3f3 f1e1 f3e3
1305|3|a6a5|8/8/5p2/rk3p1p/2p2P1P/2K3P1/R7/8 w - -|a2a5 b5a5 c3c4 a5b6 c4d5 b6c7 d5e6
1305|M2sE|h8g8|2b2rk1/5Npp/2p5/4P3/8/2BpPpP1/Q4P1q/4K3 w - -|f7h6 g8h8 a2g8 f8g8 h6f7
1305|Mas|a4b3|r5rk/3q1p1p/5Pb1/4p1P1/4P2Q/PppPB3/6K1/R6R w - -|h4h7 g6h7 h1h7 h8h7 a1h1 d7h3 h1h3 h7g6 h3h6
1305|P1|g3h4|8/5pp1/8/4PK1P/7k/8/8/8 w - -|h5h6 g7h6 f5f6 h6h5 f6f7 h4g3 e5e6 h5h4 e6e7 g3f2 e7e8q
1305|Pq1|h6g5|8/8/1p4p1/6p1/1Pk2K1P/8/8/8 w - -|f4g5 b6b5 g5g6 c4b4 h4h5 b4a3 h5h6 b5b4 h6h7 b4b3 h7h8q
1305|zD|d4c4|8/5p2/2k1p3/1p4P1/1PR1K3/5P2/8/8 b - -|b5c4 e4d4 c6b5 d4c3 e6e5
1306|3|d4c4|8/8/8/5P2/1pk5/3r4/2K5/5R2 w - -|f1f4 d3d4 f4d4 c4d4 f5f6 d4e5 f6f7
1306|Mr|d7e8|4b1r1/5k1p/p1n5/1p1p1p1N/2q2B2/2P2n1K/P1Q3p1/6R1 w - -|c2f5 f7e7 f5f6 e7d7 f6d6 d7c8 d6c7
1306|fr|f2e1|8/5pk1/4pbp1/2B4p/7P/5qP1/Q3N3/4KB1b b - -|f6c3 e2c3 f3c3 a2d2 c3c5
1306|p|e8e6|5rk1/p4ppp/1pp1r3/3p3b/3P3q/4BP1P/PPPQ1R1K/R7 w - -|e3g5 h4f2 d2f2
1306|v|e4g4|8/4r1pk/6np/pB4q1/P5Q1/2P4P/1PR3P1/7K b - -|e7e1 h1h2 g5e5 g4g3 e1h1 h2h1 e5g3
1307|1|c3b3|8/8/8/p2k2p1/5p2/PK3P2/6P1/8 b - -|d5d4 b3a4 d4e3 a4a5 e3f2 a3a4 f2g2
1307|afs|g1h2|4q1k1/6pp/8/3Rpp2/1B2n3/P4P1P/1P2Q1PK/2r5 b - -|c1h1 h2h1 e4g3 h1h2 g3e2
1307|df|a3a4|8/2nk3p/2pn4/2Qb4/P4P2/6K1/3R1PPP/8 b - -|d6e4 g3f3 e4c5
1307|p|d4c3|r3kb1r/p4ppp/2p1p3/2P2n2/5PP1/1Qp2P2/P4B1P/qN3RK1 w kq -|b1c3 a1c3 b3c3
1308|M2sE|h8g8|3r1rk1/pp3Npp/8/3Q4/4b2q/2P5/PP4PP/R6K w - -|f7h6 g8h8 d5g8 f8g8 h6f7
1308|M|d2c3|1r4k1/1p2Rpbp/p5p1/8/1P6/P1q2QP1/5PP1/6K1 w - -|f3f7 g8h8 e7e8 b8e8 f7e8 g7f8 e8f8
1308|g|e8g8|r2q1rk1/ppp2ppp/2n1pn2/3p1b2/QbPN4/4P3/PB1P1PPP/RN2KB1R w KQ -|d4c6 b7c6 a4b4
1308|zq1|d6d7|8/3k2p1/p1p2p1p/Pp3P2/1PpK2P1/2P4P/8/8 w - -|d4c5 d7c7 h3h4 c7d7 c5b6
1309|MW|g1g2|6k1/pp4p1/2p4p/2PpQ3/1P3P2/P2b2P1/1B4KP/3q4 b - -|d1f1
1309|M|c2b1q|r1bq1bBr/ppp1k1pp/2np4/8/4P3/1Q3N2/PP3PPP/RqB1K2R w KQ -|b3f7
1309|f7|c3f3|8/6pk/7p/p1R2p2/8/P4RP1/1q5P/6K1 b - -|b2d4 g1g2 d4c5
1309|q3|g7g6|8/8/1r4R1/p5K1/6P1/4k3/8/8 b - -|b6g6 g5g6 a5a4 g4g5 a4a3 g6f7 a3a2
1309|qD1|e3e4|8/p7/2k4p/7P/4PPp1/6P1/6K1/8 b - -|a7a5 g2f2 a5a4
1309|z1|h4g3|8/8/4p1k1/1p2p2p/1P2P3/3P1PK1/8/8 b - -|g6g5 g3g2 g5f4 g2f2 h5h4
1310|3|d4d5|8/8/4r3/1p1PPkp1/p1p1R2p/P1P1K2P/1P6/8 b - -|e6e5 e4e5 f5e5 e3f3 e5d5 f3g4 d5e4 g4g5 e4d3 g5h4 d3c2 h4g5 c2b2
1310|D|b3b4|3B4/1p6/p7/7p/1PP1nk1P/8/P4pK1/8 b - -|f4e3 d8b6 e3e2 b6f2 e4f2
1310|MO|g7h8|r1bq1rkb/4pp2/2np2P1/p5n1/1p3N2/1P3p2/PBP5/1K1R1BNR w - -|h1h8
1310|Md|c4e6|r3k2r/1pp2pp1/p2qB2p/4n3/6n1/2N2N2/PPP2PPP/R2Q1RK1 b kq -|e5f3 g2f3 d6h2
1310|kP|c5c8|2R5/4k1pN/p4pP1/5P1P/3PK3/8/2p5/2r5 b - -|c1e1 e4d5 c2c1q c8c1 e1c1 h5h6 g7h6
1310|vr|b7b5|8/p2b2pp/k1p2pn1/PrR5/KP1pP3/6P1/8/2R5 w - -|c5c6 d7c6 c1c6 a6b7 a4b5
1310||b4d2|8/p4p1p/5P2/3p4/R2n4/3rk3/1R1Bp2P/4K3 b - -|d3d2 a4a3 d2d3 b2e2 d4e2 a3d3 e3d3
1311|D4|d3d2|8/8/8/8/pB6/Pk6/2pK4/8 b - -|b3b2 b4c3 b2b1
1311|M2|g1h1|7k/6p1/pq3bQB/1p2pN2/4P3/8/P5PP/3n3K b - -|d1f2 h1g1 f2h3 g1f1 b6f2
1311|e|d8e7|8/4Qppk/p1p4p/1b1p4/1P3KP1/r7/8/2R5 b - -|g7g5 f4f5 a3f3 f5e5 f3e3 e5d6 e3e7
1311|gc|b6e3|6k1/5pp1/7p/6q1/8/4Q3/5PPP/2r1R1K1 b - -|g5e3 f2e3 c1e1
1311|mh|a3f8|1r3Bk1/1pp3p1/p1n1p1p1/6R1/7P/2P2Q2/P1Pq1PP1/2R3K1 b - -|d2c1 g1h2 b8f8
1312|7|f7g7|8/6k1/3p2r1/6rp/5Q1K/P5P1/8/8 w - -|f4g5 g6g5 h4g5
1312|M2sE|h8g8|rnb2rk1/pp2pNbp/6p1/2PQ1p2/5P2/6P1/Pq2P1BP/R4RK1 w - -|f7h6 g8h8 d5g8 f8g8 h6f7
1312|MR|a2f2|r6k/pp3pRb/2p2N2/3p3P/8/6R1/5r2/3K4 w - -|g7h7
1312|MW|e7d7|r1bq1b1r/p1pk2p1/6p1/1p2Q3/2B5/P7/1P1P1PPP/n1BK3R w - -|e5e6
1312|Mas|e7f6|r1b1qrk1/pp4p1/3p1bP1/3Pn1Q1/2P5/1P6/P4PP1/R1B1KB1R w KQ -|h1h8 g8h8 g5h5 h8g8 h5h7
1312|Mvr|h2h1|6k1/p4p2/1b4p1/8/PRQ4p/7P/5q2/1R5K b - -|f2f3 h1h2 f3g3 h2h1 g3h3
1312|M|e1e2|r4rk1/pp2pp1p/3p2p1/1B1Pb3/5P2/2N3Pb/PPP1Rq1P/R2Q3K b - -|h3g2
1312|Pq|f4e4|6k1/1p3p1p/p3P1p1/3Q1p2/3Pq3/7P/P4PK1/2r5 w - -|d5e4 f5e4 e6e7 c1c8 d4d5 g8g7 d5d6 c8e8 d6d7 e8e7 d7d8q
1312|i|a7a6|2r2rk1/1pq1bpp1/p1bp1n1p/n3p3/4P2P/P1P1BN2/B1QN1PP1/1RR3K1 w - -|e3b6 c7d7 b6a5
1312|p|f6g4|r2qk2r/pp1nbp1p/2p1p1p1/7b/4P1nN/5P2/PPPN2BP/R1BQR1K1 w kq -|f3g4 e7c5 g1h1 d8h4 g4h5
1312|q3|a7a4|7k/7p/6pP/8/R3r3/1K6/P7/8 b - -|e4a4 b3a4 g6g5 a4b3 g5g4 a2a4 g4g3 a4a5 g3g2
1312|q5|g3f5|8/6p1/4k1p1/3pPnP1/3K3P/4N3/8/8 w - -|e3f5 g6f5 h4h5 f5f4 h5h6 g7h6 g5h6
1313|M6|g6h5|8/8/p1Q4p/1p3ppk/8/1q1P3K/8/8 w - -|c6e8 b3f7 e8f7
1313|M|e7f8|r4k2/pb1R1pR1/1p2p2q/1Bp1P3/7P/2P1P3/PP6/2K5 w - -|d7f7
1313|r|g3h5|q3k3/4p3/p1bp1b2/2p2PpN/2P1P1P1/3P4/3Q2K1/7R b - -|c6e4 d3e4 a8e4 g2h2 f6e5 h5g3 e5g3 h2g3 e4h1
1313|zPq1|f5e4|8/8/5pp1/8/4kPpP/6K1/8/8 w - -|g3g4 f6f5 g4g5 e4f3 g5g6 f3f4 h4h5 f4e4 h5h6 f5f4 h6h7 f4f3 h7h8q
1314|2|g8f7|r7/pp3kp1/1bpp4/8/1P1Pr1q1/5NPn/P1N3QP/5R1K w - -|f3e5 f7g8 e5g4
1314|qh|b6e3|7k/1p3K1p/p7/8/8/4q3/5P2/8 w - -|f2e3 h7h5 e3e4 h5h4 e4e5 h4h3 e5e6 h8h7 e6e7
1314|v|a8a1|1qb2rk1/1p1p2p1/4p1Qp/1p1nP3/8/3B4/2P2PPP/r4RK1 w - -|g6h7 g8f7 d3g6 f7e7 h7g7 f8f7 g7f7
1315|Mar3|e1c1|8/8/8/p3R3/P7/1Pk5/2r2r2/1KR5 b - -|c2c1 b1c1 f2f1 e5e1 f1e1
1315|pc|f7f6|r1b1k1nr/bpp3pp/p1pqpp2/4N1B1/3PP3/2P5/PP3PPP/RN1QK2R w KQkq -|d1h5 g7g6 e5g6 h7g6 h5h8
1315|z1|a6a5|8/8/3p3p/pp1Pk1p1/4P1P1/P1P2K2/8/8 w - -|f3e3 e5f6 e3d4 h6h5 g4h5
1315||c7c8|2R5/p3r1k1/1p4p1/3p1nNp/5PbP/1P1B4/1PP3P1/2K5 b - -|e7e1 c1d2 e1d1 d2c3 d5d4 c3b4 a7a5 b4b5 f5d6
1316|MW|f8e7|4r3/1p2kp2/2p4Q/p1Pb4/8/P2N1P2/1P2q1PP/7K w - -|h6d6
1316|M|b3f3|2r4k/pp1RR1pp/1b6/1Pq5/8/P4Q1P/6P1/7K b - -|c5g1
1316|P3|g3f3|8/8/7K/5p1P/5k2/5r2/5R2/8 w - -|f2f3 f4f3 h6g5 f5f4 h5h6 f3e4 h6h7 f4f3 h7h8q
1316|d|e2d1|r6k/6qn/3p1n2/2pP4/PpP1pP2/6PP/PQ5K/R2B2R1 b - -|f6g4 h2h1 g7b2
1317|P|e1b1|8/8/6K1/6P1/8/p7/8/kR6 b - -|a1b1 g6h7 a3a2 g5g6 a2a1q g6g7 a1a7
1317|fr|g2h2|5rk1/5pp1/5b1p/3B4/Q1P1P1q1/P7/3R1P1K/5R2 b - -|f6e5 f2f4 e5f4 f1f4 g4f4 h2g1 f4d2
1317|g|d3d6|r2qr1k1/5pp1/p2Qn2p/1pp5/4PN2/5P1P/PPP3P1/3RR1K1 b - -|d8d6 d1d6 e6f4
1317|q|a4c3|2kr4/2p5/p2b1p1r/2p1p3/2P1P1p1/2NR4/PP3PP1/R5K1 b - -|d8h8 d3h3 g4h3
1317|va|c6c7|1r1r2k1/p1P2pp1/7p/3pp3/P4q1N/2PP4/2K5/R2Q3R b - -|f4f2 d1d2 b8b2 c2b2 f2d2
1318|MR|c7c8q|2Q5/7p/6pk/8/8/1P2PnPb/P5rP/2R4K b - -|g2h2
1318|Mas|d8f8|5rk1/4Qppp/p4n2/1p6/8/Pb1P1Pq1/1P4P1/2R1R2K w - -|e7f8 g8f8 c1c8 f6e8 e1e8
1318|M|h7h6|8/4qp2/p3b1pk/8/1r1QB1P1/4P3/PP3PP1/1K6 w - -|d4h8 h6g5 f2f4 g5g4 h8h3
1318|cD4|d3e3|8/4b3/2k2p1p/p2p2p1/P2B2P1/1P2KP1P/8/8 b - -|e7c5 e3d3 c5d4 d3d4 c6d6
1319|D6|e3d4|8/2k5/4Q2p/4P1p1/1K1q2P1/8/8/8 w - -|e6c4 d4c4 b4c4 c7c6 c4d4
1319|Mfs|b4a3|2b2rk1/1p3ppp/3p4/6q1/P1P5/p4Q2/5RPP/4R1K1 w - -|f3f7 f8f7 e1e8 f7f8 f2f8
1319|Mxs|c5e4|R2r3k/7p/1p3ppP/4p3/4n3/Q3P3/P2q1PP1/6K1 w - -|a3f8 d8f8 a8f8
1319|M|e1d1|8/5p2/p3pk2/6r1/P2P3p/4PqP1/5P1K/3Q1R2 b - -|h4g3 f2g3 g5h5 h2g1 h5h1
1319|f|b5a4|5n1k/2p3pp/1p1prq2/4r3/B7/2P5/PP1QRPPP/2K1R3 b - -|e5e2 e1e2 e6e2 d2e2 f6f4 c1b1 f4a4
1319|vD|f6c6|4rqk1/p4p2/2Q4p/3p1R2/8/1P1P3P/P1P3P1/7K b - -|e8e1 h1h2 f8b8 g2g3 e1e2 h2h1 b8g3 c6c8 g8g7
1320|5|g7f7|8/2n2k2/P1p2p1p/K1P1p1pP/4P1P1/5P2/8/8 w - -|a5b6 c7a6 b6a6
1320|D1|c4d4|8/8/8/7p/3K2kP/8/8/8 b - -|g4h4 d4e3 h4g3 e3e2 g3g2
1320|M2asO|b7b6|5rk1/p2q2pp/1pp1b1p1/2Q5/4PB2/1P1P4/1PP3P1/5RK1 w - -|c5f8 g8f8 f4d6 f8g8 f1f8
1320|M|f3e4|2kr2r1/pp3pbp/8/3p2q1/3PP3/2P4P/PP4P1/RN1QR1K1 b - -|g7d4 c3d4 g5g2
1320|P3|b4b3|R7/8/8/1p5P/8/1k6/pr4PK/8 w - -|h5h6 b2b1 h6h7 a2a1b a8a1 b1a1 h7h8q
1320|e|h1g1|3k4/1pp2p2/p2b3r/3P4/P1P3B1/5N2/1P4P1/R5K1 b - -|d6c5 g1f1 h6h1 f1e2 h1a1
1320|r|a3e3|2Q5/6k1/8/3p2r1/P2Pp3/4Rb2/1P4rP/4K3 b - -|g2g1 e1d2 g5g2 e3e2 g2e2
1321|Mas|d1d3|8/1p3k2/p2p2qp/2pP1p2/7r/2BR1Pp1/1P2Q1P1/6K1 b - -|h4h1 g1h1 g6h5 h1g1 h5h2 g1f1 h2h1
1321|Mr|f7g6|2R5/6pp/6k1/8/P3p3/3bN3/1r2r1PP/5RK1 w - -|c8c6 g6h5 f1f5 g7g5 g2g4 h5h4 c6h6
1321|M|g6g5|6k1/p4p2/1pnr4/2p2bpp/2P5/1PB2B2/P4PPP/4R1K1 w - -|e1e8 g8h7 e8h8 h7g6 f3h5
1321|M|h7g8|6k1/p5p1/1p2p3/4P1PQ/5PKp/1P1r3P/P4q2/8 w - -|h5e8 g8h7 g5g6 h7h6 e8h8 h6g6 h8h5
1321|z1|b2c2|8/8/8/1p1k4/p7/P1P5/2K5/8 b - -|d5c4 c2b2 c4d3
1322|MO|g8f8|5k2/p4pp1/1p2p2p/nB2P3/5P2/P7/1P3PqP/2KR4 w - -|d1d8 f8e7 d8e8
1322|Mc|a4c2|6rk/1p3p1p/p7/2n2p2/8/8/PKbBr2P/3R4 w - -|d2c3 f7f6 c3f6 g8g7 d1d8 e2e8 d8e8
1322|Mf|e8f8|5k2/1p1b1p2/p1p1p1p1/3pP1q1/3P4/2P3r1/PP3R2/1K3RN1 w - -|f2f7 f8g8 f7f8 g8h7 f1f7 h7h6 f8h8
1322|d|c7e5|5rk1/4pr1p/4p1pb/pPppq2n/P4P2/3P1R1P/3QNRBK/8 w - -|f4e5 h6d2 f3f7 f8f7 f2f7 g8f7 b5b6
1322|e6|f4g3|8/7Q/1pq2k1p/2p1p1p1/2P5/2P2Pp1/4K2P/8 w - -|h7h6 f6f7 h6c6
1322|e6|f5e5|6k1/2Q5/p7/2pPK3/2P1P3/5q1P/P7/8 b - -|f3g3 e5e6 g3c7
1322|g|c3e4|rn1q1rk1/1p3pp1/2p2n1p/p7/Pb1pN3/1B1P1Q1P/1PPB1PP1/R3R1K1 b - -|f6e4 e1e4 b4d2
1322|k|b6c5|r4rk1/pb2bp1p/2q1pnp1/2p5/2PpN3/P2B1P2/3PQ1PP/1RB1R1K1 w - -|e4f6 e7f6 d3e4
1323|M2|f7g6|r1bq1rk1/ppp1b1pn/2n3pp/3NP3/2B5/5N2/PP3PPP/R1B2RK1 w - -|d5e7 g8h8 e7g6
1323|MO|g1f1|3r2k1/5p1p/pQ4p1/1p2n3/8/1Nb5/P4PPP/5K2 b - -|d8d1 f1e2 d1e1
1323|McP1|a5a6|8/8/P4kpK/7p/5P1P/2p5/8/8 b - -|c3c2 a6a7 c2c1q a7a8q c1f4 h6h7 f4c7 h7h8 c7g7
1323|c|f8d6|r3k2r/p1pb1ppp/B1pb4/4q3/4p3/5P2/PPP3PP/R1BQR1K1 w kq -|e1e4 e5e4 f3e4
1323|q3|e4f5|8/p4k2/8/5KR1/r5P1/8/8/8 b - -|a4a5 f5f4 a5g5 f4g5 a7a5 g5f4 a5a4 f4e3 a4a3 e3d2 a3a2
1324|2ea|f5f8|4Rrk1/pq4pp/3p4/2p5/2P2B2/1P6/6PP/5RK1 w - -|e8f8 g8f8 f4d6 f8e8 f1f8 e8d7 f8f7 d7c6 f7b7
1324|Mv|f3h1|2r2k2/1p3p1p/1b1p1P2/p2Pp1Q1/7P/6P1/3K4/2N4q w - -|g5g7 f8e8 g7g8 e8d7 g8f7 d7d8 f7e7
1324|c|b7d5|7k/6bp/1n6/1p1b4/6B1/1P4P1/3pQP1P/2qN2K1 w - -|e2e8 d5g8 g4e6 c1d1 g1g2 d1g1 g2g1 d2d1q g1g2 d1d5 e6d5
1325|M|g1f1|5k2/5n2/1b1pQP2/pp1P4/2pqB3/1P1P3P/2P4K/5r2 w - -|e6e7 f8g8 e7e8
1325|P1|d3c3|8/8/p7/p7/PP4p1/2k2pP1/5K2/8 w - -|b4b5 a6b5 a4b5 a5a4 b5b6 a4a3 b6b7 a3a2 b7b8q
1325|afs|h8e8|r2kr3/ppp1b1pp/4Qn2/3P4/3q1B2/2N3P1/PPP5/R3K2R w KQ -|f4c7 d8c7 c3b5 c7d8 b5d4
1325|d|f7e6|r2k1b1r/pp5p/2n1pNq1/5pBQ/3p4/2P5/PP4PP/R5K1 w - -|f6h7 g6g5 h5g5
1325|fr|f6e4|1r1qkr2/pbp1b1pp/1p2Q3/4P3/2B1n3/8/PPP2PPP/R1B1K2R w KQ -|c4b5 c7c6 b5c6 b7c6 e6c6 d8d7 c6e4
1325|kds|c4c5|3r1rk1/ppq2ppp/2pbb3/2P1n3/3QP3/P1N4P/1P2BPP1/R1B2RK1 b - -|e5f3 e2f3 d6h2 g1h1 d8d4
1326|1|b6b5|8/8/p3p3/1p1k4/1P3Pp1/P2K2P1/8/8 w - -|d3e3 d5c4 e3e4 c4b3 e4e5 b3a3 e5e6
1326|Mf|g7f8|1rr2k2/3q1p2/3p1np1/4pNQ1/1p1pP3/pP1P2P1/P1P2P2/R4RK1 w - -|g5h6 f8e8 h6h8 f6g8 h8g8
1326|zD1|c2d2|8/8/8/4k1p1/8/6P1/3K4/8 b - -|e5e4 d2e2 g5g4
1326|zq1|h3g4|8/6k1/3p4/p2Pp1pP/P1p1P1K1/1pP5/1P6/8 b - -|g7h6 g4f5 h6h5 f5e6 g5g4 e6d6 g4g3 d6c7 g3g2
1326||e7g5|8/p7/1p6/1P3kbR/6rP/5K2/8/8 w - -|h5g5 g4g5 h4g5 f5g5 f3e4 g5f6 e4d5 f6f5 d5c6 f5e5 c6b7 e5d6 b7a7
1326||f4f2|8/p3R3/8/7p/6k1/1P2K2n/PB3r2/8 w - -|e7g7 g4f5 g7f7 f5e6 f7f2 h3f2 e3f2
1327|ML|f3d1|r4k1r/ppp3p1/1bn2N2/6p1/2B5/8/PP4PP/R2bR2K w - -|f6d7
1327|Mcs|e6d7|5r1k/pbRQN1pp/1p6/4p3/4q3/8/2P3PP/6RK b - -|e4g2 g1g2 f8f1
1327|Mc|e8e5|5rk1/1p3pp1/p1p3R1/4rn2/P3N3/5Q1P/BP5K/4q3 w - -|e4f6 g8h8 f3h5 f5h6 g6h6 g7h6 h5h6
1327|MsB|h8e8|2krr3/pp1n3p/2p1Qnp1/5p2/2B1PB1P/2q3P1/P1P1KP2/R6R w - -|e6c6 b7c6 c4a6
1327|M|g7g6|3r2k1/pp3p1p/2n2qp1/1Q3N2/2p1R1P1/2P4P/PP1r1P2/4R1K1 w - -|e4e8 d8e8 e1e8
1327|e6|f2e3|8/8/8/2p2Q2/7K/4k1P1/3p4/6q1 w - -|f5c5 e3e2 c5g1 d2d1q g1d1
1327|vP3|d3e4|8/8/3kP1pp/2rP4/3RK2P/1p4P1/8/8 b - -|b3b2 d4b4 c5c4 b4c4 b2b1q
1327|v|b7b6|rr4k1/6pp/1q2p3/pQ1pPp2/Bn1P4/5N1P/5PP1/2R3K1 w - -|c1c8 b8c8 b5b6
1328|MW|d7b7|2R5/1r2kpp1/1Q2p3/8/8/5qPP/5P1K/8 w - -|b6d8
1328|M|b2b4|8/6pk/R6p/6P1/pr5P/6K1/8/3b4 w - -|g5g6 h7h8 a6a8 b4b8 a8b8
1328|f|d4g7|r4rk1/pb3pBp/1p1P2p1/1N1n2q1/8/5P2/PP2B1PP/R2Q1RK1 b - -|d5e3 f1f2 e3d1
1328|zP1|c2b3|8/8/k1p5/2P1p1p1/PpP1p1P1/1K2P2P/8/8 b - -|a6a5 b3b2 a5a4 h3h4 g5h4 g4g5 h4h3 g5g6 h3h2 g6g7 h2h1q g7g8q h1h2
1329|MasA|f6h7|r4r1k/p3Nppn/1p6/3p4/1P3P2/1PP1n1q1/2Q3P1/1K1R4 w - -|c2h7 h8h7 d1h1 g3h4 h1h4
1330|MasA|d6a3|5r1k/3rNppp/p7/8/3pQ3/q1P1R3/P4PPP/6K1 w - -|e4h7 h8h7 e3h3
1330|Mc|h7h8|r2q1r1k/1ppnbpp1/p3b2p/8/3BP3/P1NB3P/1PPQ2P1/2KR3R w - -|d2h6 h8g8 h6g7
1330|MxsC|d8d4|6k1/pp3ppp/2p1pn2/Q7/2Pr1q2/1P3B2/P4PPP/3R2K1 w - -|a5d8 d4d8 d1d8 f6e8 d8e8
1330|P|f5f4|8/2BPK3/8/6p1/3r1pk1/8/8/8 w - -|c7d6 f4f3 d7d8q
1330|af|f8e8|r2qr1k1/p4pbp/1pn1b1pB/3p4/8/3P1PP1/PP1QN1BP/R4RK1 w - -|h6g7 g8g7 d2c3 d8f6 c3c6
1330|fPq|d4e5|8/6p1/1p6/1K2kp2/P6P/4bP2/1N6/8 w - -|b2c4 e5f4 c4e3 f4e3 b5b6 f5f4 a4a5 e3f3 a5a6 f3e3 a6a7 f4f3 a7a8q
1330|f|g5h6|8/5k1p/3p3K/r4P1P/pp1p4/3Pn3/1PP2R2/R7 b - -|e3g4 h6g5 g4f2
1330|vPr|g6f6|1b6/3R1p2/5k1P/8/r4PK1/6P1/8/8 w - -|h6h7 f6g7 d7f7 g7f7 h7h8q
1330|v|d4c2|r2qkb1r/pQ3ppp/4p3/2ppP3/5P2/2N1B3/PPn3PP/R4RK1 w kq -|b7c6 d8d7 c6a8
1330||e3g3|1k1r3r/ppp3B1/6p1/5p2/2P2P2/N5Q1/PP3KPq/R3R3 b - -|d8d2 e1e2 d2e2 f2e2 h2g3 g7h8 g3g2
1331|MO|b7f3|r6r/4Rp1p/3p1kp1/ppn5/5PP1/1B3b1P/P1PK4/4R3 w - -|e7f7
1331|MsC|f3f6|2kr4/pp3p1p/2p2Qp1/8/8/2N5/P1q2PPP/1R4K1 b - -|c2b1 c3b1 d8d1
1331|Ms|d2h2|5rk1/1R3ppp/8/p7/8/5QP1/PPq4r/5RK1 w - -|f3f7 f8f7 b7b8 c2c8 b8c8 f7f8 f1f8
1331|Pq1|h2g3|8/8/7p/6p1/P7/6k1/1K6/8 w - -|a4a5 g5g4 a5a6 g3h2 a6a7 g4g3 a7a8q g3g2 a8b8
1331|kdfs|a6c6|5rk1/8/2R4p/2bPqpp1/2PpP3/5P2/1r4PP/3QRNK1 b - -|d4d3 c6c5 e5d4 g1h1 d4c5
1331|ke4|g6f6|3b4/pp4p1/3p1k2/3Pp2p/3pPP1P/3P2K1/PP1B4/8 w - -|f4e5 d6e5 d2g5 f6g6 g5d8
1331|k|g1h2|r2q1k1r/1pp1bpp1/2P5/2Pp1b1p/3P4/4PP2/1R1NBP1K/2BQ1R2 b - -|e7d6 f3f4 d8h4
1331|p|f4e5|r5k1/pnQ3p1/4pr1p/1p1qBp2/3P4/2P3P1/PP2RP1P/4R1K1 b - -|f6f7 c7f7 g8f7
1331|q1|b4c5|8/8/pp3k2/2P2P1p/P4K1P/8/8/8 b - -|b6c5 a4a5 c5c4 f4e4 c4c3 e4d3 f6f5 d3c3 f5g4 c3d2 g4h4
1332|6|f7f6|8/8/4QK2/3P4/5k2/p7/q7/8 b - -|a2b2 f6f7 a3a2
1332|M2|h7f6|r2q1rk1/1p3p2/4pnP1/p1pp1n1Q/3P1P1p/2PB3P/PP3P2/2KR2R1 w - -|g6f7
1332|Mds|b3c4|r1b1kb1r/1p3p2/pqn1p1p1/3pPn2/2P2P1p/2PP1N2/P1N1B1PP/R1BQ1R1K b kq -|f5g3 h2g3 h4g3 f3h2 h8h2
1332|MsE|e1f1|r1b2rk1/1p4p1/p6p/3pQ3/3N4/2PB3n/PP3qPP/R4R1K b - -|f2g1 f1g1 h3f2
1332|Mv|g8h8|r2qr2k/ppp3p1/2nb1pB1/3p1p2/3P4/1PP1P3/PB1n1P2/R2QK3 w Q -|d1h5 h8g8 h5h7 g8f8 h7h8 f8e7 h8g7 e7e6 g7f7
1332|P|h6h7|7R/p1p4P/1p3p2/4k3/2P5/2K2p2/P2B3r/8 b - -|f3f2 h8e8 e5f5 h7h8r h2h8 e8h8 f2f1q
1332|c|e1g1|5bk1/6p1/2R1P1P1/8/8/8/1PK5/6r1 w - -|c6c8 g1g6 e6e7 g6c6 c8c6
1332|p|h4h5|5rk1/1q4p1/1Pr1p1Q1/2P2pPP/p2P4/4P3/8/BR4K1 b - -|e6e5 g6c6 b7c6
1333|MvsC|c2c1|5rk1/pR1Q1ppp/8/8/8/5BPP/P5PK/q1r5 w - -|d7f7 f8f7 b7b8 c1c8 b8c8 f7f8 f3d5 g8h8 c8f8
1333|Mv|d8d6|r1b3k1/ppp2ppp/3q4/4Q1B1/3n4/1B6/P4PPP/R5K1 w - -|e5e8 d6f8 b3f7 g8h8 e8f8
1333|ea|b6a7|7r/Pb1kb3/3p1p2/1Pp5/2NpPBp1/3P2Pr/2P4P/R3R1K1 b - -|h3h2 g1f1 h2h1 f1e2 h8h2 e2d1 h1e1 d1e1 h2h1 e1d2 h1a1
1333|e|c4c2|2r5/4bQ1p/kp1pN1n1/p3p3/8/6P1/PBq2P1P/3R2K1 w - -|d1c1 c2b2 c1c8 b2b1 g1g2
1333|m|d6f8|3rkBnr/pp3pp1/2p1b2p/q7/4P3/2N2P2/PPPQ1P1P/2KR1B1R b k -|d8d2 d1d2 e8f8
1334|M2H|g8h7|4R3/5ppk/4N2p/2pn3P/1p6/p7/P1K5/5r2 w - -|e6f8 h7h8 f8g6 h8h7 e8h8
1334|Mrs|f8g7|2r4k/4r1b1/1q3p1p/4pP2/3pP2Q/2nP2P1/1p2BK1R/7R w - -|h4h6 g7h6 h2h6 e7h7 h6h7 h8g8 h7h8 g8f7 h1h7
1334|afr|f7e6|r1b1kb1r/ppqn4/4p1p1/3pP2p/8/6Q1/PPP2PPP/R1B1KB1R w KQkq -|g3g6 e8d8 c1g5 f8e7 g5e7 d8e7 g6g7 e7e8 g7h8
1335|1|b4c3|8/8/4k2p/3pP2P/6P1/2K5/8/8 b - -|e6e5 g4g5 h6g5 h5h6 e5f6 h6h7 f6g7 h7h8r g7h8
1335|3|f5g5|8/2P5/1K3p2/6k1/1R4pp/8/8/2r5 w - -|b4b5 g5h6 b5c5 c1c5 b6c5
1335|Mf|c6c7|4r2k/1BP3pp/1Q3p2/3q4/5P2/Pp1p4/1P4PP/2KR4 b - -|d5c4 c1b1 c4c2 b1a1 c2d1
1335|Pq1|f4e4|8/8/3p4/4p3/PK1pk1p1/8/1PP2P2/8 w - -|a4a5 e4f3 a5a6 f3f2 a6a7 g4g3 a7a8q g3g2 a8f8
1335|d|d5c6|r4bnr/ppp3p1/2P2k1p/2q2b1Q/2Bp4/8/PPPN1PPP/R1B2K1R b - -|f5d3 c4d3 c5h5
1335|qh|d1d2|8/6P1/8/3bp3/8/1P4K1/3Rk3/8 b - -|e2d2 b3b4 e5e4 b4b5 e4e3 g3f4 e3e2
1335||f1f2|1Q6/1pp2k2/p2p1p2/6p1/4q3/2P1n3/PP3R2/K1B5 b - -|e3c2 f2c2 e4c2 b8c7 f7g6 a2a3 c2c1
1336|MkR|g1h1|1k4r1/ppp5/4Rp2/3p3p/1P1P2q1/P4n1Q/2P2PB1/RN5K b - -|g4h3 g2h3 g8g1
1336|Mvr|g1g3|2k5/pp1bq3/2p3rp/5p2/3Qp3/1BP1PpR1/PP3P1K/3R4 b - -|e7h4 h2g1 g6g3 f2g3 h4g3 g1f1 g3g2 f1e1 g2e2
1336|M|d8g8|6R1/p3kpp1/B1p1p3/B1p5/4Nb1p/5b1P/PPP2P1r/R5K1 b - -|h2h1
1336|m|c6e5|r1b1k2r/pppp1ppp/1b2q3/4n3/2Q1P3/B1P2N2/P2N1PPP/3R1RK1 w kq -|c4e6 d7e6 f3e5
1337|1|h5g4|8/3k4/4p1p1/p1p1P3/1pP2Pp1/1P3K2/P7/8 w - -|f3g4 d7e7 g4g5 e7f7 g5h6
1337|MsB|f8b4|2kr3r/1p1n4/1np2p1p/p2p2p1/Pb1P4/1P1B1PB1/4NPPP/2R2RK1 w - -|c1c6 b7c6 d3a6
1337|c|c8b7|r2q1rk1/1bp3pp/p3p3/1p3p2/2nPnP2/P1P1PN2/2Q1B1PP/1RB2RK1 w - -|e2c4 b5c4 b1b7
1337|frs|e4e3|2r3k1/p7/Qp1n2pp/2ppq3/5R2/1P2p3/P4RPP/6K1 w - -|a6c8 d6c8 f4f8 g8h7 f2f7 e5g7 f7g7 h7g7 f8c8
1337|f|e3g5|5r1k/p1p4r/1p1p4/4p1B1/4Q3/2P5/PPP2PP1/2K5 b - -|h7h1 c1d2 f8f2 d2d3 h1d1 d3c4 d6d5 e4d5 d1d5
1337|q1|a5b4|8/8/4p3/5pp1/PpP1k2p/7P/3K2P1/8 w - -|a4a5 e4d4 a5a6
1337|vr|d3e2|8/6k1/1R4p1/6q1/2Pp1pP1/4bB2/2P1Q3/7K b - -|g5h4 e2h2 h4e1 h1g2 e1f2 g2h3 f2f3
1337|z1|a3a4|8/1p2k3/1p6/1Pp1P2p/P1PpK2P/8/8/8 b - -|e7e6 e4f4 d4d3 f4e3 e6e5
1338|D3|e6c6|5r2/6kp/2R3p1/4p3/4P3/2P5/2r2PPP/3R2K1 b - -|f8f2 g1h1 f2g2 c6c7 g7h6
1338|MB|c1d2|rnb1k2r/pp3ppp/2pp1b2/q2P4/2P1p3/2N2P2/PP1BP2P/R2QKBNR b KQkq -|f6h4
1338|M|e6d8|2rnkb1r/p3pppp/8/3Q4/8/2q1B3/P1P2PPP/3R2K1 w k -|d5d7
1338|q|e5c4|8/2p3r1/1p1p4/p2P1k2/2nB3P/4R2K/8/8 w - -|e3f3 f5e4 d4g7 e4f3 h4h5 c4e3 h5h6 e3f5 h6h7
1338|zq1|h7h6|8/2p5/p2k2pp/1p1Pp3/1P2K1P1/8/P6P/8 w - -|h2h4 d6e7 e4e5
1339|MO|d8d2|6k1/pp3p1p/2p2b2/7R/5PP1/8/bPBr1r2/2K1R3 w - -|e1e8 g8g7 h5h7
1339|vP4|b5b4|8/5P2/pk6/2bp3p/1p5P/5K2/3B2P1/8 w - -|d2e3 d5d4 e3d4 c5d4 f7f8q
1340|2|c4c8|2r3k1/p5q1/bp2p1P1/3pP1Q1/3P4/5r2/5P2/1R2K2R w K -|h1h7 g7h7 g6h7
1340|M|g8e7|r3k2r/ppp1np1p/8/8/4NB2/5PP1/PPP4P/2KR4 w kq -|e4f6 e8f8 f4h6
1340|M|g8h7|r2q1b1r/pp1n1Qpk/2p4p/3np3/2BP4/8/PPP3PP/R1B2RK1 w - -|c4d3 e5e4 d3e4
1340|cf|a7b6|r1b2kn1/4q1p1/1p2p3/n3P3/8/7Q/P4PPP/R4RK1 w - -|h3f3 f8e8 f3a8 e7b7 a8b7
1340|fq|g4f4|8/8/8/p2Kp1p1/1r2Pk2/1P6/5P2/2N5 w - -|c1d3 f4f3 d3b4 a5b4 d5e5 f3f2 e5f5 f2f3 e4e5 g5g4 e5e6 g4g3 e6e7
1340|va|d7g7|3r2kr/1pp3qp/1p4pQ/4R3/3n1P2/8/PP4PP/4R2K w - -|e5e8 d8e8 e1e8 g8f7 e8e7 f7e7 h6g7
1341|1|e4e3|8/8/4K2p/8/5p1P/4k3/6P1/8 w - -|e6f5 h6h5 f5g5
1341|M|f6d5|2r1r3/1p1n3p/p5pk/3n1p2/PR6/2B1P1P1/1P3P1P/2R3K1 w - -|b4h4 h6g5 f2f4 d5f4 e3f4
1341|fD|d1a4|rn2kb1r/p4ppp/bp2pn2/2q5/Q1B5/4PN2/PP1N1PPP/R1B2RK1 b kq -|b6b5 a4c2 b5c4
1341|m|g8d5|1r1q1r1k/p1Q3p1/3p1b1p/3bnp2/7P/2P2P2/PP2PBP1/2KR1B1R w - -|c7d8 f8d8 d1d5
1341|z4|e6f6|8/4b3/1p1p1k1B/1Pp3p1/2P1K1P1/8/8/8 w - -|e4d5 f6f7 d5c6
1342|M7|h6h5|6R1/8/4p1R1/1p1pP2k/7P/2P2K2/1P3P2/3rq3 w - -|g6g5 h5h4 g5g4 h4h5 g8h8
1342|Mas|b8b3|r4r1k/6R1/2p2p1P/2P1p3/p4nQ1/Pq2B3/1P3P2/2K5 w - -|g7h7 h8h7 g4g7
1342|MsC|d7d6|8/1p2r2k/p2Q1p1p/3P4/4qp2/P1P5/1P3PPP/2R2K2 b - -|e4e2 f1g1 e2e1 c1e1 e7e1
1342|M|g7e5|r7/p4N2/1p4p1/4b2k/2B5/6PP/P6K/2q5 w - -|c4e2
1342|cD7|f4f3|8/8/8/6R1/7P/4kq1K/8/8 w - -|g5g3 f3g3 h3g3 e3e4 g3g4 e4e5 g4g5 e5e6 g5g6 e6e7 g6g7
1342|h|c8c7|3Rb3/2R1k3/1p2p1pp/8/1r2B3/2p1P2P/5PP1/6K1 b - -|e7d8 c7c3 b4e4
1342|if|h3h4|2r2bk1/R4p1p/2q1p1p1/3nP3/2N2P1P/1P3R2/2P2QP1/7K b - -|f8c5 f2d2 c5a7
1343|MU|b7d5|5rk1/7p/4rp2/3Q4/1P1BpqP1/2P2n1P/P5K1/5R1R b - -|f3h4 g2g1 f4g3
1343|MasA|d1a4|1r5r/pp2k3/1b2bp2/4p3/Q2nB3/P7/1P3PPP/R4RK1 b - -|d4e2 g1h1 h8h2 h1h2 b8h8 e4h7 h8h7 a4h4 h7h4
1343|Mas|g1g2|3r3r/p1pk4/Q1p1p3/6b1/2NP4/P1P2RP1/1P2R1KP/1q6 b - -|h8h2 g2h2 d8h8 h2g2 b1h1 g2f2 h8h2
1343|McL|f6h7|r2r1q1k/pp3p1n/6P1/3Np3/8/1B6/PPP2PP1/2Kb3R w - -|h1h7 h8g8 d5f6
1343|MsC|b6b7|6k1/1Q1Rb3/p3Pqpp/1p6/8/P7/1P2rPPP/5RK1 b - -|f6f2 f1f2 e2e1 f2f1 e7c5 d7d4 c5d4 g1h1 e1f1
1343|M|e7e1|4rbkr/pp5p/2p5/5Q2/2P5/8/PP4PP/4qR1K w - -|f5f7
1343|e|c2b3|r1b3r1/1p1pB2p/1k3p2/8/1p3P2/1Pn2BP1/PK1R3P/4R3 b - -|a8a2 b2c1 a2a1 c1c2 a1e1
1343|kas|c8b7|r2q1rk1/1bp1bppp/8/p2pP3/8/3B1R2/PPP3PP/R1BQ2K1 w - -|d3h7 g8h7 f3h3 h7g8 d1h5
1343|kvcP|b1c1|6R1/2kr4/5p2/p6p/1pp1P3/P3N2P/1PP2p2/2KNb3 b - -|e1d2 c1b1 d2e3 d1e3 d7d1 e3d1 f2f1q
1344|M2|d1g1|r3k2r/p2p1pp1/B1p1p2p/2P1P3/5P1K/4B3/6qP/R5QR b kq -|g7g5 f4g5 h6g5
1344|Mr|e7d5|7r/R6p/1pp2k2/3n2N1/5Pp1/8/PPP4r/2K1R3 w - -|e1e6 f6f5 a7f7 d5f6 e6f6
1344|Mx|g3h4|2k3r1/p1p2p2/2pp4/7p/4qR1K/P1P5/1P2N3/R2Q4 b - -|g8g4 f4g4 e4g4
1344|M|f6f8|r1k2r2/1pp3pp/p1n3q1/1N1Q4/7P/8/P4PP1/3R1RK1 w - -|d5d7 c8b8 d7c7
1344|Ps|a5c6|k7/P3b3/2N5/4P3/3K2pp/8/5PP1/8 b - -|h4h3 g2h3 g4h3 c6e7 h3h2 e5e6 h2h1q
1344|d|b4c5|2k2rr1/pp6/3p2np/2PPp2q/2P1Ppn1/2B2NP1/P4PB1/R2QR1K1 b - -|f4g3 f2g3 f8f3
1344|i|d4g7|r1bqk1nr/ppp1bpQp/3p4/8/4PB2/8/PPP2PPP/RN2KB1R b KQkq -|e7f6 g7g3 f6b2
1344|mh|e7g5|k7/pp3pp1/2p5/6b1/5Pn1/1P6/P1P2NPr/5RK1 w - -|f2g4 h2h5 f4g5
1344|z1|g3f3|8/8/4k1p1/7p/5P1P/5K2/8/8 b - -|e6f5 f3e3 f5g4 e3e4 g4h4 f4f5 g6f5 e4f5 h4g3
1345|5|b4c3|8/6Kn/7P/8/3N4/p1k5/8/8 w - -|d4b5 c3b4 b5a3
1345|M|g5e7|r3k2r/1b2Bppp/1pn1p3/pQb5/4n3/P4N2/1P2PPPP/3RKB1R b Kkq -|c5f2
1345|M|g5f6|8/p5pp/4Qbk1/2p5/Np3qP1/PP5P/1BK5/5q2 w - -|e6e8 g6h6 e8h5
1345|fqD|e8g7|r5k1/pppb2np/3p2p1/1P1P4/2PNN3/P3P2P/4B1P1/5K2 w - -|e4f6 g8f7 f6d7 f7e7 e2g4 h7h5 g4e6
1345|if|b7a8|b3r2k/3R2pp/6q1/p4p2/4p3/1B2Q2P/P4PP1/6K1 w - -|b3f7 g6f6 f7e8
1345|pa|d5e3|8/bp3r1k/p1p3p1/P6p/1P3p1P/2PRn2P/3R4/7K w - -|d3d7 h7g7 d7f7 g7f7 d2d7 f7e6 d7b7 a7c5 b4c5
1345|x|g6g4|8/3nr2k/pp1p4/3P1R1p/2P3qP/1P3Q2/P4K2/8 w - -|f5h5 g4h5 f3h5
1345|z1|c5d6|8/8/1p1k4/p2P1pp1/P1P5/4K1P1/8/8 w - -|e3d4 d6e7 d4e5
1345||c2a3|q5k1/5R2/3p2P1/2p2NB1/3b4/nP6/6P1/1K6 w - -|b1c1 d4b2 c1b2 a8g2 b2a3 g2a8 a3b2
1346|D6|d6c5|8/6pp/4pk2/2Qq1p2/3P1P2/7P/6P1/7K b - -|d5c5 d4c5 f6e7 h1g1 e7d7
1346|M3|d4d6|2r5/3K2k1/p2R1p2/1p3P2/1P4P1/P2R4/8/2r5 b - -|c1c7 d7e6 c8e8 e6d5 e8e5 d5d4 c7c4
1346|Mrs|g1h1|5r1k/p4r1p/1p4pP/4R3/2Pp2Q1/1P1P2P1/P4q2/4R2K b - -|f2f1 e1f1 f7f1 h1g2 f8f2 g2h3 f1h1
1346|M|c1b2|7N/p1p1k1pp/1r6/4pb2/Q7/KPq5/PB4PP/R6R b - -|c3c5 b3b4 c5e3 b2c3 e3c3 a4b3 b6a6
1346|P1|b6a7|8/K7/8/1P6/6p1/5k2/8/8 b - -|g4g3 b5b6 g3g2 b6b7 g2g1q a7a8 g1a1
1346|Pq1|e4d5|8/8/7p/3K4/8/4P1k1/8/8 b - -|h6h5 e3e4 h5h4 d5d6 h4h3 e4e5 h3h2 e5e6 h2h1q
1346|c7|e7g7|8/6r1/6pk/6rp/5Q2/7K/6P1/8 w - -|h3h4 g7f7 f4g5
1346|m|f7d5|2r4k/pb2q1b1/1p4Qp/3Bp1p1/8/5PPP/PP6/3RR1K1 b - -|e7c5 g1g2 b7d5
1346|z1|d5c6|8/8/2k5/2P1p2p/1K3p1P/5P2/8/8 w - -|b4c4 e5e4 f3e4 f4f3 c4d3 f3f2 d3e2 f2f1q e2f1
1346|zD1|e4e5|8/p7/3k4/1p2P3/2pK3p/P6P/1P6/8 b - -|d6e6 d4e4 a7a5
1347|Mhr|g8h8|5n1k/pp2QB2/4b1p1/3pqp2/8/8/PPP3P1/6K1 w - -|e7f8 h8h7 f8g8 h7h6 g8g6
1347|MsB|e6a2|2kr2nr/pp1nb1pp/2pR4/5b2/4NB2/2P5/qP2QNPP/4KB1R w K -|d6c6 b7c6 e2a6 a2a6 f1a6
1347|M|f2f4|5rk1/1bq1pp1p/3p2p1/pPp3n1/P1P2P2/2N1P1P1/3Q3P/R4RK1 b - -|g5h3
1347|M|h2g3|2k3r1/ppq2p2/4pQ2/2p5/3p4/3P2P1/PPPB4/R3R1K1 b - -|c7g3 g1f1 g3g2
1347|Pq1|g7g6|8/8/6p1/4p1p1/2K2kP1/3P3P/8/8 w - -|c4d5 f4g3 d5e5 g3h3 d3d4 h3g4 d4d5 g4f3 d5d6 g5g4 d6d7 g4g3 d7d8q
1347|drs|f7f6|rq2k2r/3b2p1/ppnPppp1/3p4/5B2/5N2/PP3PPP/2RQ1RK1 w kq -|c1c6 d7c6 d6d7 c6d7 f4b8
1347|gd|c3e4|r2q1rk1/pp1n1pbp/4pnp1/4N1B1/3PN3/3Q4/PP3PPP/2R2RK1 b - -|d7e5 d4e5 d8d3
1347|h|d1d4|3r1r1k/1b3qbp/p1pB2p1/5p2/2PR1P2/1PN2B1P/P1Q3P1/2R3K1 b - -|g7d4 g1h1 d8d6
1347|kP|d7b5|Q2q1rk1/1P3pp1/4pnp1/1b1p4/2r5/4P3/2P2PPP/R3K2R w KQ -|a8d8 f8d8 a1a8 d8a8 b7a8q
1348|1|b5c6|8/5p2/2k3p1/7p/4K3/5P1P/6P1/8 w - -|e4e5 c6d7 e5f6
1348|MU|d4c4|2k5/1pp2ppp/8/p2r4/1nK5/P3PPB1/1P3P1P/R7 b - -|b7b5 c4b3 d5d3
1348|M|d8e8|r3qk1r/1p2b1p1/p1n1pnQ1/2pp2Np/P1PP4/8/1P1BNPP1/R3K2R w KQ -|g5e6 f8g8 g6g7
1348|P5|c4b6|8/8/1n3P1P/3k4/6p1/3p4/2p5/2K5 w - -|h6h7 b6a4 h7h8q
1348|dr|g3h3|8/pb2k3/p3P2b/5p2/2P3r1/P2Q3K/1P6/R3R3 b - -|b7g2 h3h2 h6f4 h2g1 g2e4 g1f2 e4d3
1348|i6|h5g6|6k1/5p2/6P1/p7/5q2/7K/2P3Q1/8 b - -|f4h6 h3g4 h6g6
1348|m|c2b2|8/p1p1kp1p/6p1/8/2P5/1PbrB3/PR2KPPP/8 b - -|d3e3 e2e3 c3b2
1348|r|h1d1|q4rk1/5ppp/3N4/1Q6/rPp5/5P2/3R2PP/1K1R4 b - -|a4a1 b1c2 a8a2 c2c3 a2b3 c3d4 a1d1 d2d1 b3d1
1349|MasA|f4g5|r6r/pp1k1pp1/4p3/3pP1P1/3P4/P7/1P1Bn1PP/R4R1K b - -|h8h2 h1h2 a8h8
1349|ev4|h2h3|8/8/7p/4b3/8/1k5P/2pK1PP1/2B5 b - -|e5f4 d2d3 f4c1
1349|f|d1d2|1rb1k1nr/p3ppbp/2p3p1/4q3/2P5/2N1B3/PP1QBPPP/R3K2R b KQk -|b8b2 d2b2 e5c3 b2c3 g7c3 e1d1 c3a1
1349|h7|e4e3|3Rr1k1/4Ppp1/7p/8/6q1/P3p1P1/1P3P2/1K5R w - -|d8e8 g8h7 e8h8
1349|p|b3b7|r2qk2r/1Q2bppp/p1n1b3/3pPp2/3P4/2N2N2/PP3PPP/R1B2RK1 b kq -|c6a5 b7a8 d8a8
1349|s5|c3d2|8/5p2/1N1P4/4n1p1/2p3P1/p4P2/K2k4/8 w - -|b6c4 e5c4 d6d7
1350|M2sE|h8g8|r4rk1/p4Npp/2p1Q3/1pP2p2/5n2/3q4/PP1N1PPP/3R2K1 w - -|f7h6 g8h8 e6g8 f8g8 h6f7
1350|M6|h7h6|8/5p2/4q1pk/3p3p/3Q3P/4P1P1/5P1K/8 w - -|d4h8
1350|M7|c2c1q|8/2r2kpp/8/8/1p4P1/4R2P/3R2K1/2q5 w - -|d2f2 f7g6 e3e6 g6g5 f2f5 g5h4 f5h5
1350|P|c1d1|8/6k1/p2r2p1/4p3/4p3/1R6/2p1BPPP/1b1RK3 b - -|d6d1 e2d1 c2c1q
1350|fr|g2f3|k1r2r2/pp1R4/4p3/8/1q1P4/1P3PQ1/4N3/2R2K2 b - -|c8c1 e2c1 b4b5 f1f2 b5d7
1351|6|e4f4|8/8/7k/6p1/5qPp/7P/5Q1K/8 w - -|f2f4 g5f4 h2g2 h6g6 g2f3 g6g5 f3e4
1351|D|h3g3|r4rk1/pp1q4/2ppN1p1/2n4p/5P2/6Q1/PPP2PPP/R3R1K1 b - -|c5e6 g3g6 e6g7
1351|Mvs|b3f7|2q5/p4Qpk/7p/4Np2/3Pn3/2n1P3/P4PPP/5RK1 b - -|c3e2 g1h1 e4f2 f1f2 c8c1 f2f1 c1f1
1351|afrs|f2h2|2kr3r/ppp2p1p/7n/3P2p1/4P3/4Q1Pq/PPP1N2R/5RK1 b - -|h3h2 g1h2 h6g4 h2g1 g4e3
1351|cD|c6c4|4r3/4pk2/8/4q3/2Q4p/6R1/P5PK/8 b - -|e7e6 c4h4 e8h8 h4h8 e5h8
1351|d3|e3b3|8/8/6p1/2p3k1/2Pp4/1r3P1R/5K2/8 w - -|f3f4 g5f4 h3b3
1352|6|c7c6|8/3k4/2p1p1p1/5p2/3PqPp1/4P1K1/2Q3P1/8 w - -|c2e4 f5e4 g3g4 c6c5 d4c5 d7c6 g4g5
1352|MH|c1d2|r1r5/1p6/3pk1p1/4p3/3nPP2/1P1P4/1P1K2PP/4BR1R b - -|c8c2 d2e3 c2e2
1352|MasA|d3c2|Qn1kr2r/2q2p2/1pPp4/2p1pNp1/2P1Pnp1/8/1PB2PPP/R4RK1 b - -|f4e2 g1h1 h8h2 h1h2 e8h8 f5h4 h8h4
1352|Mdfr|h2d6|rn1qk1n1/ppp3p1/3bppN1/3p2pQ/3P4/1P2P3/PBP2PP1/RN2K3 w Qq -|g6e5 g7g6 h5g6 e8f8 g6f7
1352|Ms|h8h7|6r1/2r1qppk/4p2p/p2pP2Q/3P3R/2P3RP/P5PK/8 w - -|g3g7 g8g7 h5h6 h7g8 h6h8
1352|Pq5|a4b5|8/8/3n1P2/1k6/6P1/8/8/6K1 w - -|g4g5 b5c6 g5g6 c6d7 g6g7 d7e6 g7g8q
1352|af|d5c3|r2q1rk1/pb2ppbp/1p4pB/2p3Q1/8/1BnP1N1P/P1P2PP1/R4RK1 w - -|h6g7 g8g7 g5e5 g7g8 e5c3 b7f3 g2f3
1352|ger|h7g6|2r2qk1/1b4r1/p5pQ/3p2P1/8/1N6/PK5R/8 w - -|h6h8 g8f7 h2f2 f7e7 f2f8 c8f8 h8g7
1352|i|e8e7|1r1q3r/p1pbkp2/1bBp4/4P3/1P6/2p2Q2/P4PPP/R4RK1 w - -|f3f6 e7e8 f6h8
1352|mh|b4d2|1r4k1/2n4p/2P2pp1/4p3/2N1P3/7P/1R1q2P1/6K1 w - -|b2b8 g8f7 c4d2
1352|s4|e8b5|8/8/1p1p4/1b1P1Pp1/3K1kP1/8/8/3B4 w - -|f5f6 b5e8 d1a4 b6b5 a4b5 e8b5 f6f7
1352|vas|d1e1|r2q3r/pp1k1p2/2n3p1/2ppPpP1/5B2/N1PP2p1/PP2B1P1/R3Q1K1 b - -|h8h1 g1h1 d8h8 e2h5 h8h5 h1g1 h5h2 g1f1 h2h1 f1e2 h1g2
1352||c4d4|8/8/1p6/4b3/p2k4/P7/1PKN4/8 w - -|d2f3 d4d5 f3e5 d5e5 c2c3 e5d5 c3b4 d5c6 b4a4
1353|ML|b1a3|8/2k2ppp/R1P5/3n4/1b1P1P2/N4bP1/2r4P/R5K1 b - -|c2g2 g1f1 d5e3
1353|M|d3b3|2r3k1/1b5p/pq4NP/3p4/3P1Q2/1R4R1/1K3PP1/2r5 b - -|c8c2 b2a3 b6a5
1353|eas|h8d8|r1kr4/p1pnQ1R1/1p6/8/8/2Pq1PPP/P4K2/4R3 w - -|e7d8 c8d8 g7g8 d7f8 g8f8 d8d7 f8a8
1353|h|b7c6|8/6p1/2b1k2p/1P2p3/8/4K1P1/7P/8 w - -|b5c6 e6d6 e3e4 d6c6 e4e5 c6d7 e5f5 d7e8 f5g6
1353|m|d4e4|3r4/1pp2pp1/p1b1k2p/4P3/4rB2/8/PPR3PP/4R1K1 w - -|c2c6 b7c6 e1e4 d8d1 g1f2
1353|p|c8b7|r4rk1/1b3ppp/p3p3/3pP3/6PP/2R5/q1P1BP2/2QK3R w - -|c3a3 a2a3 c1a3
1353|vacfs|f3c3|r1bq1bkr/ppp3pp/8/3p4/3nP3/2Q3N1/PPP2PPP/R1B1K1NR b KQ -|f8b4 c3b4 d4c2 e1f1 c2b4
1354|3|a4a3|6k1/2p5/1pP1PR2/6K1/3r4/p6P/8/8 w - -|e6e7 d4e4 f6f8
1354|4|e6f5|8/7p/p1k5/1p2KB2/1P2b3/7P/P7/8 b - -|e4f5 e5f5 c6d5 a2a3 d5c4 f5g5 c4b3 g5h6 b3a3 h6h7 a3b4
1354|MsC|b6c5|r3k2r/p3nppp/4p3/2b1Pb2/4q3/5N2/PP1Q1PPP/2RR2K1 w kq -|d2d7 e8f8 d7d8 a8d8 d1d8
1354|MxC|f4d4|1k1r4/ppp1Q3/2p4p/6pq/2br4/P7/3R1PPP/6KR w - -|e7d8 d4d8 d2d8
1354|M|h7g7|4r3/6R1/5R2/1p4B1/6kP/1P2P3/1P4r1/K7 b - -|g2g1 f6f1 g1f1 a1a2 e8a8 g7a7 a8a7
1354|ac|d6c7|2kr2nr/ppP2ppp/2p3q1/4P3/Q1P4b/2N2N1b/PP3RPP/R1B3K1 b - -|h4f2 g1f2 g6g2
1354|k|c3e2|6k1/pp3pp1/4pr1p/1Pqp4/P4r2/1P1R4/3QNPPP/5RK1 b - -|f4f2 f1f2 c5f2 g1h1 f2f1 e2g1 f6f2 d2f2 f1f2
1354|qD1|g4f5|8/8/3k3p/4pK2/8/6P1/7P/8 b - -|d6d5 g3g4 e5e4 f5f4 d5d4 h2h4 e4e3 f4f3 d4d3
1354|vP|f5e3|r7/2P3pp/p3k3/R7/8/4n2P/5KP1/8 w - -|a5a6 a8a6 c7c8q
1354|zq1|e6f5|8/8/1p6/p2p1k2/P2P1Pp1/1P6/5K2/8 w - -|f2g3 f5e4 g3g4 e4d4 f4f5 d4e5 g4g5 d5d4 f5f6
1355|Mc|c1b2|5r2/pr2Npk1/1p1p2p1/3N4/6R1/2P5/Pb6/5K2 w - -|e7f5 g7h8 g4h4 h8g8 d5f6
1355|M|g8h8|3r3k/5pp1/8/pp2b1P1/P2q2Q1/1B6/1PP5/1K6 w - -|g4h5 h8g8 h5f7 g8h8 f7h5
1355|as|e3f4|2r2r2/6k1/p2q1p1p/1p3Qp1/3pPbP1/1B1P4/PP4K1/R6R w - -|h1h6 g7h6 a1h1 f4h2 h1h2 d6h2 g2h2
1355|q7|b7b8q|1QK5/4k3/8/6p1/8/r7/5p2/3R4 b - -|a3c3 b8c7 c3c7 c8c7 g5g4 d1f1 g4g3
1355|zq1|g5f4|8/2k5/2p1p3/p1K1Pp1p/P4p2/6P1/7P/8 w - -|g3f4 h5h4 h2h3 c7d7 c5b6 c6c5 b6c5 d7c7 c5b5
1356|Mrs|e2g2|8/p4r1k/3QN1pp/8/1PP1p3/P4rn1/6R1/6K1 b - -|f3f1 g1h2 f1h1 h2g3 f7f3 g3g4 h6h5 g4g5 f3f5
1356|i|b4a5|2rq1rk1/4ppbp/1n1p2p1/PP1P4/n3PP2/B2QN1P1/6BP/1R3RK1 b - -|c8c3 d3d2 c3a3
1357|1|f5g4|8/8/3k4/4p1pp/2P3p1/3K1P1P/8/8 w - -|f3g4 h5g4 h3g4
1357|M2O|g1h2|1k5r/p1p2pp1/1p6/3BP3/P2P2Qb/N1P1q3/1P5K/R4R2 b - -|h4g3 h2g2 h8h2
1357|M5|f8e6|8/8/2N1np2/5k1p/5PpP/4K1P1/8/8 w - -|c6e7
1357|Mas|f8c8|2r5/k7/bR3pP1/p1P1pPr1/q2pP3/3P3P/1Q4BK/8 w - -|b6a6 a7a6 b2b6
1357|Ma|g3g4|5r1k/6p1/p4qPp/2p1PP2/2Pp1QK1/3r4/1P3R2/R7 b - -|h6h5 g4h5 d3h3 h5g4 f6h4
1357|Mks|e6e2|5rk1/2p2ppp/8/3Q4/8/1PPR2P1/r3q2P/5RK1 w - -|d5f7 f8f7 d3d8 e2e8 d8e8 f7f8 f1f8
1357|P|h7h8q|3R3Q/8/p3kb2/1p6/4p3/P1Pp3P/1P6/7K b - -|f6h8 d8h8 d3d2 h8d8 e4e3 h1g2 e3e2 d8d2 e2e1q
1357|f7|f3g4|6r1/Q4p1p/6pk/8/5PK1/2r5/P5PP/8 b - -|f7f5 g4h4 g6g5 f4g5 g8g5 a7b6 g5g6 b6d4 g6g4 d4g4 f5g4
1357|g|d1d3|r3kb1r/1p3ppp/4p3/2PqPn2/bB6/PN1Q1N2/2P2PPP/R4RK1 b kq -|d5d3 c2d3 a4b3
1357|h|d1g4|8/1p3rk1/p6p/5B2/3R2bP/2Pn4/P4P2/6K1 w - -|d4g4 g7f6 f5d3
1357|i|e2f2|6r1/p1p1qp1k/4bR1p/3pN1r1/3P4/2N3P1/PPP2Q1K/6R1 b - -|g5h5 h2g2 e6h3 g2f3 e7f6
1357|q1|b4a5|8/1K6/1p6/P7/2k5/P7/8/8 b - -|b6a5 b7b6 a5a4 b6a5 c4b3 a5b5 b3a3 b5c4 a3b2
1357|qD1|e5d6|8/5k1p/p2Kp2P/1p6/1P3P2/P7/8/8 b - -|f7f6 d6c6 f6f5 c6b6 f5f4 b6a6 e6e5 a6b5 e5e4 b5c4 e4e3 c4d3 f4f3
1357|v|c2c5|r1q1r1k1/1p3p1p/5p2/p1Q5/Pn4P1/1P3B1P/3R1P2/2R3K1 b - -|e8e1 c1e1 c8c5
1358|Pq|d4e5|8/8/8/pkn1Kp2/5P2/1P2B2p/7P/8 b - -|c5b3 e5f5 a5a4 f5g6 a4a3 f4f5 a3a2 f5f6 a2a1q
1358|p3|g2g4|8/4k2r/3p1pR1/3Pp3/4P1P1/8/4KP2/8 b - -|e7f7 g6g5 f6g5
1358|q1|c4c5|8/6K1/8/2P3p1/6k1/8/8/8 b - -|g4f5 c5c6 f5e6 g7g6 g5g4 g6g5 g4g3 c6c7 e6d7 c7c8q d7c8 g5g4 g3g2
1358|q1|d3d4|8/8/3K4/p1p5/1pPk4/1P6/P7/8 w - -|d6c6 a5a4 b3a4 d4c4 a4a5 c4d4 a5a6 c5c4 a6a7
1358|x|d5c3|7k/p2r1pp1/1q2p2p/1p6/4Q3/P1n5/5PPP/3RR1K1 w - -|e4a8 b6d8 a8d8 d7d8 d1d8
1358|z5|g7e6|8/5k2/4Np2/3KpPn1/4P3/8/8/8 b - -|g5e6 f5e6 f7e7 d5c4 e7e6
1358||g2g4|8/5qpk/8/6Qp/3BbPP1/4P2P/7K/8 b - -|f7a2 h2g3 a2g2 g3h4 g2f2 h4h5 g7g6
1359|6|e4e5|8/5Q2/p5pk/1p2P3/7p/P4P1q/1PP5/1K6 b - -|h3f1 b1a2 f1c4 f7c4 b5c4 e5e6 h6g7 e6e7 g7f7 e7e8q f7e8
1359|Md|h6g5|r1b2rk1/5pp1/p2p1q2/2nPp1b1/1pP4R/3B2P1/PPQN1P1P/R5K1 w - -|d3h7 g8h8 h7g8 f6h6 h4h6 g7h6 c2h7
1359|v5|d2e4|8/8/p1n1p3/2p1Pkp1/p1PpN3/P2K2PP/2P5/8 b - -|c6e5 d3e2 f5e4
1359|zq1|b7b6|8/3k1p2/1p4p1/1p1KP2p/1P5P/6P1/1P6/8 w - -|b2b3 d7e7 d5c6
1360|MP1|g1h1|8/8/8/1p6/1P6/P5k1/7p/7K b - -|g3h3 a3a4 b5a4 b4b5 a4a3 b5b6 a3a2 b6b7 a2a1q
1360|e4|c3c4|8/1b6/4p1k1/p1p1P2p/1pK1P2P/1P6/P7/5B2 b - -|b7a6 c4c5 a6f1
1360|h|e5e8|r3Qrk1/6p1/2p2b1p/pp6/3B4/PP3P1P/1P4P1/R4RK1 b - -|f6d4 e8e3 d4e3
1360|vc|a6b6|r5k1/ppp2p2/1q4p1/7p/5Q1P/2PR1P2/PP4r1/1K1R4 w - -|d3d8 a8d8 d1d8 g8g7 f4e5 b6f6 d8g8 g7g8 e5f6
1361|d|g2f3|4r3/1p1k1p2/p1p1q3/4Q2p/PP1P4/2P2P2/7P/4R1K1 b - -|e6g6 g1f2 e8e5
1361|vad|c7c6|7r/1q1p1QR1/1pkb3B/1pp1p3/4P2P/8/2PK1P2/r7 w - -|f7d5 c6c7 g7d7 c7d7 d5b7
1362|MW|f6e4|r2q2rk/ppp2p2/3pb3/6R1/4n3/2P4P/PPPQ1PP1/R5K1 w - -|g5h5 h8g7 d2h6
1362|M|d8e8|1r2qr2/ppp3k1/3pp2p/2PN2pP/4Q3/5P2/PPB2b2/2K4R w - -|e4h7
1362|c|d3e5|5rk1/pppb1qp1/3p3B/2b1n1Q1/4Pn2/P1N2R1P/1P4PK/3R4 w - -|f3f4 f7f4 g5f4 f8f4 h6f4
1362|e|e7c6|r1b2r1k/p4ppp/2N4b/8/8/8/PPP2PPP/1K1R2NR b - -|c8b7 c6d4 b7g2
1362||f2f3|5r2/2q1kpp1/2Ppp3/4N2p/4n3/QP3P2/2P3PP/1N3RK1 b - -|c7b6 g1h1 e4f2 f1f2 b6f2 a3c1 d6e5
1362||f4f5|8/6p1/7p/5P2/3k2P1/2n1pK1P/4B3/8 b - -|c3e2 f3e2 d4e4 h3h4 e4f4 g4g5 h6g5
1363|D1|f3e3|8/8/8/pK6/1p6/4k3/P7/8 w - -|b5a5 e3d4 a5b4 d4d5 b4b5 d5d6 b5b6 d6d7 b6b7
1363|Mvf|g2h3|6k1/Q6R/6p1/3q2B1/8/5PPK/4r2P/8 b - -|d5f5 g3g4 f5f3 h3h4 e2h2
1363|mh|e5f7|r2qk2r/1p1n1Np1/2pbpn1p/p6P/3P1B2/3Q2N1/PPP2PP1/2KR3R b kq -|d6f4 c1b1 e8f7
1363|zqD1|f6f5|8/8/1p2k3/5p1p/1P2K2P/5P2/8/8 w - -|e4f4 e6f6 b4b5 f6e6 f4g5
1364|Mc|g6e7|r4r1k/1p1qn1p1/p1p4p/3p1b2/3B4/5N1P/PPPQ1PP1/4R1K1 w - -|d2h6 h8g8 h6g7
1364|M|f3f4|R7/6pk/7p/4N3/5P1K/R7/6rP/6r1 b - -|g2h2 a3h3 g7g5 f4g5 h6g5 h4h5 h2h3
1364|q1|h4g5|4k3/8/8/4p1Pp/4K3/5P2/8/8 b - -|h5h4 f3f4 h4h3
1365|MR|b2d2|b7/p6k/1p2n2p/3N4/2p5/5BRP/P2r4/6K1 w - -|d5f6 h7h8 g3g8
1365|MasA|c3b4|r1b2r1k/1p2N1pp/p3np2/4p2Q/1q2P3/5R2/P5PP/2BR3K w - -|h5h7 h8h7 f3h3
1365|Ms|e4e5|5r2/6pk/5qbp/2R1Q3/Pr1P4/4P3/5PPP/5RK1 b - -|f6f2 f1f2 b4b1 c5c1 b1c1 f2f1 c1f1
1365|MvC|a1c1|2r3k1/p5pp/1p3p2/4p3/3n4/P3N2Q/1P3PPP/2R3K1 b - -|c8c1 e3f1 d4e2 g1h1 c1f1
1365|P5|f3e5|8/1p6/2P4p/4n3/p5p1/7p/3k1P1P/7K w - -|c6c7 e5d3 c7c8q
1365|kD|g8g3|8/1p5p/2pP4/4Bk2/p2K1P2/P5rP/1P6/8 w - -|d6d7 g3g8 e5c7
1365|r1|e6e7|8/4k3/6pp/4Pp2/3K1P1P/8/8/8 w - -|d4d5 e7d7 e5e6 d7e7 d5e5 h6h5 e5d5 g6g5 f4g5
1365|v5|d6e5|5N2/8/6p1/4kp1p/2p2n1P/p1P1KP2/P7/8 w - -|f8d7 e5d6 e3f4 d6d7 f4g5 d7e6 g5g6
1366|4|e5e4|3k4/8/3P4/p1p5/Bp2pp2/1P1P1Pb1/6Kp/8 w - -|d3e4 c5c4 b3c4
1366|MH|d3d2|8/6Rp/3p1k2/4qN2/4P1P1/5K2/3p4/8 w - -|g4g5 f6e6 g7e7
1366|Mks|e8e4|5rk1/1Q3ppp/p2p4/3P4/2Pqr3/8/P5P1/1R3R1K w - -|b7f7 f8f7 b1b8 e4e8 b8e8 f7f8 f1f8
1366|Ms|d2b2|5rk1/p4ppp/8/3Pp1q1/8/P1R1PQ2/1r4PP/5RK1 w - -|f3f7 f8f7 c3c8 g5d8 c8d8 f7f8 f1f8
1366|c|c1d2|6k1/5pp1/2P1r2p/1p1Q3P/p3p3/q3B3/P1BK1PP1/8 b - -|e6d6 d5d6 a3d6
1366|d|f6h6|r1r3k1/4b1p1/3p3q/3Pp1N1/p1p1Pn1Q/P6b/1PBN3P/1K1R2R1 w - -|h4h6 g7h6 g5h3
1366|q|h3h2|1k6/8/p3P2p/P2B4/3P1KP1/1p6/7r/8 w - -|e6e7 h2e2 d5e4 e2e4 f4e4
1367|4|g7f6|4B3/1p5p/1Pp1bk2/2Pp4/8/4P3/7K/8 w - -|e8c6 e6c8 c6d5
1367|MasA|e6d4|r4r1k/p3Nppp/1p1p4/5Q2/3n4/P4R2/1q3PPP/3R2K1 w - -|f5h7 h8h7 f3h3
1367|P3|f5e5|8/8/1PR5/4k3/5r2/1KP1r3/8/8 w - -|b6b7 f4f8 c6c8 f8c8 b7c8q
1367|Pq1|d6c6|8/8/p1K5/1p1p4/7k/1PP5/P7/8 b - -|b5b4 c3c4 d5d4 c6b7 d4d3 c4c5 d3d2 c5c6 d2d1q
1367|P|e5e1|7k/5bp1/2BP3p/p1r3p1/8/P4P2/6PP/3Rr1K1 w - -|d1e1 c5c6 d6d7 c6d6 e1e8 f7e8 d7e8q
1367|m|c8b7|1r2r3/1B2bk1p/p2p1np1/3Pp3/2P5/1PN1p1P1/P2Q1P1P/3RR1K1 b - -|e3d2 d1d2 b8b7
1367|zD1|g5h4|8/8/6p1/p7/1p4Pk/1P3K2/P7/8 w - -|f3f4 h4h3 f4g5 h3g3 g5g6 g3g4 g6f6 g4f4 f6e6
1367||e2g3|2kr3r/1bp2pp1/1p6/p2Pp2p/P1P3nq/B1PB2NP/6P1/1RQ2RK1 b - -|h4g3 d3f5 c8b8 h3g4 h5g4 c1e1 g3h2
1368|5|e8e7|8/2K1kpp1/3p3p/3P4/2P3P1/5P1n/8/8 w - -|c4c5 d6c5 d5d6 e7f6 d6d7
1368|Mf|f7e6|r2r4/pp5Q/4kp2/2p5/q1P5/2PP3P/P4PP1/n2R2K1 w - -|d1e1 e6d6 h7e7 d6c6 e1e6 d8d6 e7d6
1368|MsO|f7e6|4k3/3r2b1/p3p1p1/1pB3q1/1P1P2Pr/P4Q1p/7P/5RK1 w - -|f3f8 g7f8 f1f8
1368|Ph3|f8f3|8/P7/1K6/1P6/3p4/4kR2/8/r7 b - -|e3f3 b6b7 d4d3 b5b6 d3d2 a7a8q a1a8 b7a8 d2d1q
1368|q1|f4g5|8/8/p6p/2K3kP/1P2p3/8/3P4/8 w - -|c5b6 g5g4 b6a6 g4f3 b4b5 f3e2 b5b6 e2d2 b6b7
1368|vc|f8f5|r1b3k1/3p3p/1pn1p1p1/p1p2r2/P4p1q/1BBP1Q2/2PN1PPP/5RK1 w - -|b3e6 d7e6 f3c6 h4e7 c6a8 e7b7 a8b7
1369|MU|b6b5|6k1/6p1/7p/1R1p4/2p5/2P2P1P/1P3QPK/2q1r3 b - -|e1h1 h2g3 c1g5
1369|MxsC|e8e4|2rB2k1/2p2ppp/3p4/pQ6/4r3/8/P1q2PPP/4R1K1 w - -|b5e8 e4e8 e1e8
1369|cfr|c7d7|r2k3r/1p1q2p1/2pn1nQ1/p5B1/P2P4/2P2P1P/6P1/R3R1K1 w - -|g5f6 g7f6 g6f6 d8c7 e1e7
1369|if|a4a2|8/1p1r3p/1pkpbp2/2p1b3/3PP3/2P3P1/r2Q1P1P/2R3K1 w - -|d4d5 c6c7 d2a2
1369|r3|g7f8|5k2/r7/PR6/7p/6p1/5pP1/7P/5K2 w - -|b6b8 f8e7 b8b7 a7b7 a6b7
1370|1|e4d3|8/6p1/3k4/p1p2PPp/P1Pp3P/3K4/8/8 b - -|d6e5 f5f6 g7f6 g5g6 e5e6 g6g7 e6f7 g7g8q f7g8
1370|3|c7b6|8/4R3/1kP3r1/1P6/7p/2K3p1/8/8 w - -|e7b7 b6c5 c6c7 g6g8 b7b8 g8c8 b8c8
1370|M6|h7h8|7k/p4p2/5Ppp/8/8/2P2q2/1PKQ3P/8 w - -|d2h6 h8g8 h6g7
1370|MC|g1h1|2rr1b1k/pb3Q1p/1p2p1pB/3qP1N1/8/5P2/P3n1PP/1BRR3K b - -|d5d1 c1d1 d8d1
1370|Mf|g8h7|R7/5ppk/1p5p/4P2n/2P3Q1/PP3PP1/5PK1/2qr4 w - -|g4f5 g7g6 f5f7 h5g7 f7g8
1370|Mvd3|g3g4|8/6k1/R6p/PR4p1/6K1/r4r1P/5P2/8 b - -|f3f4 g4h5 a3h3
1370|P1|e6f6|8/8/5Kp1/5p1p/1pk2P1P/6P1/P7/8 b - -|c4c3 f6g6 c3b2 g6h5 b2a2 g3g4 b4b3 g4g5 b3b2 g5g6 b2b1q
1370|c7|e6d6|8/3k4/3q4/8/pR6/P1P5/1P6/K7 w - -|b4d4 d7c7 d4d6
1370|zD|e3d4|8/8/3p1kp1/3Pp3/3BP1P1/1K6/8/8 b - -|e5d4 b3c2 f6e5 c2d3 g6g5
1370|zq1|e3e4|8/4k3/1p6/4pP1p/2P1K2P/8/8/8 b - -|e7f6 e4d5 f6f5 d5c6 e5e4 c6b6 e4e3 c4c5 e3e2
1371|3|f4f5|8/7p/3k4/1p1r1Rp1/p5P1/P6P/1P2KP2/8 b - -|d5f5 g4f5 d6e5
1371|D1|f6e6|8/p7/4K3/1P6/Pk6/8/8/8 b - -|b4a4 e6e5 a4b5 e5d4 b5b4 d4d3 b4b3 d3d2 b3b2
1371|Mas|g2h1|6r1/1p1k2qp/p1p1p2p/2Pp1p2/1P6/P2N2rP/4PQ1K/R4R1B b - -|g3h3 h2h3 g7g4 h3h2 g4h5 f2h4 h5h4
1371|e|e3d3|4r1k1/1p1b1pp1/p4q1p/8/P1P5/1P1Q1N1P/5PP1/1R4K1 b - -|d7f5 d3f1 f5b1
1371|f|b1d2|r1b1k2r/p1p2ppp/2p5/3p4/4n2q/B1P5/PPQN1PPP/R3KB1R b KQkq -|h4f2 e1d1 c8g4 d2f3 g4f3 g2f3 f2f3 c2e2 f3h1
1372|MsO|f3e5|1k1r1bnr/pnpqpppp/1p6/1P2N3/Q3P1b1/1NP5/P3BPPP/R1B1K2R b KQ -|d7d1 e2d1 d8d1
1372|M|d1b1|1r5k/p5pp/4Qb2/2P5/1q1PN3/4P3/P5PP/KR5R b - -|f6d4 e3d4 b4d4 e4c3 d4c3 b1b2 c3b2
1372|e|h6h5|8/1pp2kpp/1p1p4/1B1P1p1q/4nP2/P5P1/6KP/2Q5 w - -|c1c7 f7f6 c7d8 f6g6 b5e8 g6h6 e8h5
1373|1|e4f5|8/8/3k3p/4pKpP/2P2pP1/p4P2/P7/8 b - -|d6c5 f5e5 c5c4 e5f6 c4c3 f6g7 c3b2 g7h6 b2a2
1373|Mas|g4g7|r2qk3/pp3pQ1/2p5/3pP3/4n2r/2NBP1p1/PP4P1/R1B2RK1 b q -|h4h1 g1h1 d8h4 h1g1 h4h2
1373|MsB|f3e5|2k3nr/B1p1bpp1/1p4bp/4N3/2P3P1/3r3P/PP1N1P2/2KR3R b - -|d3c3 b2c3 e7a3
1373|MxC|e2f2|5r1k/p5p1/2p1Q2p/8/8/2Pq4/PP3RPP/5R1K b - -|d3f1 f2f1 f8f1
1373|M|h1f1|1R6/p1p2pkp/8/4N3/2P1n3/1P1Bq3/2K3PP/5R2 b - -|e3d2 c2b1 e4c3 b1a1 d2a2
1373|Pq1|g4h4|8/8/2p5/p1p5/2P4K/1P6/Pk4P1/8 b - -|b2a2 g2g4 a2b3 g4g5 a5a4 g5g6 a4a3 g6g7 a3a2 g7g8q a2a1q
1373|afs|e7f6|6k1/r1q2rpp/2b1Rb2/2p5/1p1p1N2/1P1P2P1/1BPQ3P/1K2R3 w - -|e6e8 c6e8 e1e8 f7f8 e8f8 g8f8 f4e6 f8g8 e6c7
1373|gafr|g1f1|2r3k1/5pp1/4p1b1/7p/4P3/2PRP1PP/4r1B1/R4K2 b - -|e2g2 f1g2 g6e4 g2f2 e4d3
1374|1|c4c5|8/8/pp6/2P5/PP1k4/5p2/3K4/8 b - -|b6c5 b4c5 d4c5 d2e3 c5b4 a4a5 b4a5
1374|3|d5d4|8/1p3k2/3p2p1/1P2p3/3r4/6P1/5PK1/3R4 w - -|d1d4 e5d4 g2f3 d4d3 f3e3 f7e6 e3d3
1374|M6|g6h5|8/8/p3Q3/1p3ppk/8/5KPP/PP1q4/8 w - -|g3g4 f5g4 h3g4 h5h4 e6h6
1374|Mr|e5d7|6k1/3N3p/1p1q4/pP1P2p1/P2Q2P1/5p1P/8/6K1 b - -|d6g3 g1f1 g3g2 f1e1 g2e2
1374|Mv|h8g7|r4r2/1b3pkP/pp2pn2/2p5/3pP1P1/PP1q4/1B1P3Q/2KR3R w - -|h2h6 g7h8 h6f6
1374|M|f8c8|2r5/5p1k/p3pBp1/1p4QP/3Pp3/4P2P/7q/4K3 w - -|h5g6 f7g6 g5h4 h7g8 h4h8 g8f7 h8g7 f7e8 g7e7
1374|ev|f7e6|5rk1/3B3p/r1p1p2b/1p1p2q1/p2P4/P4Q1P/1P4P1/3R1RK1 w - -|d7e6 g8h8 f3f8 h6f8 f1f8 h8g7 f8g8 g7h6 g8g5
1374|f|h3h4|8/p1Q4p/6pk/2p5/3bB2P/8/q1P2PP1/6K1 b - -|a2a1 g1h2 d4e5 c7e5 a1e5
1374|m|e3f4|1k1r4/1pp3p1/p2b1pp1/3Pp3/5B2/2NP3q/PPP2P2/1K3QR1 b - -|h3f1 g1f1 e5f4
1374|vc|c2c7|5rk1/2R2pp1/8/3q4/8/r6P/4Q1P1/2R4K b - -|a3h3 h1g1 d5d4 e2f2 h3h1 g1h1 d4f2
1375|4|e7d6|8/8/3k2p1/p1pB2Kp/7P/P2b4/1P6/8 w - -|d5f7 d6e7 f7g6
1375|5|h2g3|8/5pp1/p1P1n2p/K2N4/5P2/6k1/8/8 w - -|f4f5 e6d4 c6c7
1375|D1|g5f5|8/8/8/p1k2K2/P7/8/8/8 b - -|c5b4 f5e4 b4a4 e4d3 a4b3 d3d2 b3b2
1375|c|e6e4|r3k2r/1pp2ppp/1p1p1n2/8/4q3/P3Q3/1PP2PPP/R1B2RK1 w kq -|e3e4 f6e4 f1e1 f7f5 f2f3 e8d7 f3e4
1375|d|h5h6|1r1q1rk1/p1p2p1p/2p3pP/3p4/4PBP1/2P2P2/b1P1Q3/2KR1B1R b - -|b8b1 c1d2 d5e4
1375|f|c6d5|3rk2r/pp3pp1/4pnqp/3p4/2PN4/1P6/P3QPPP/R3R1K1 w k -|d4e6 f7e6 e2e6 e8f8 e6e7 f8g8 e7d8
1375|p|e3e2|6k1/5p1p/5p2/8/pb3P2/5KP1/P1P1R2r/N7 b - -|h2e2 f3e2 b4c3 a1b3 a4b3
1376|M|c1e3|r3k2r/pppb2p1/7q/3p1p2/3n4/PP1QBNP1/4PNBP/R4RK1 b kq -|d4f3 e2f3 h6h2
1376|M|d7c8|2QR4/5pk1/4rq1p/p7/8/7P/5PP1/7K b - -|e6e1 h1h2 f6f4 g2g3 f4f2
1376|Pq1|b4c5|8/8/7p/2Kp3P/5k2/1P6/8/8 b - -|f4e4 b3b4 d5d4 b4b5 d4d3 b5b6 d3d2 b6b7 d2d1q
1376|d|f1b5|r3k2r/pp2qppp/2n1bn2/1Bb5/Q7/2N2N2/PPP2PPP/R1B1K2R b KQkq -|e6b3 c1e3 b3a4
1376|f7|g4b4|3kr3/4p3/p2P4/1p1KP3/1Q6/2r5/6PP/8 b - -|e7e6 d5d4 c3c4 b4c4 b5c4
1376|mh|g5f6|r1b2b1Q/pppn1k2/3p1Bp1/5p2/3P4/8/PPPNBPqP/R3K2R b KQ -|g2h1 e2f1 d7f6
1376|vP3|g6g7|8/2R3P1/8/5K2/8/3k4/2p3r1/8 b - -|g2g7 c7g7 c2c1q
1376|vdrs|a8g8|6rk/1pp1b1r1/3p3p/p2Pp1Nq/2P1p1RP/4Q3/PP3P2/2K3R1 w - -|g5f7 h5f7 e3h6 g7h7 g4g8 f7g8 g1g8
1376|vq|h2g3|k6r/p7/1bpr4/8/2R3p1/3N2P1/PPP2P2/5RK1 b - -|d6h6 c4g4 h6h1 g1g2 h8h2 g2f3 h1f1 g4g8 a8b7
1376|zq1|f7g7|8/6k1/4p1p1/6Kp/4P1p1/6P1/7P/8 w - -|e4e5 g7f7 g5h6
1377|M6|b7b8q|1Q6/K7/1Pk5/2P3p1/5q2/8/8/8 b - -|f4a4
1377|MU|g3g4|4r1k1/pp2qp1p/3p2p1/2pP4/P1B2PK1/7P/1P1B1bP1/1R3Q2 b - -|e7h4 g4f3 h4g3
1377|Mc|f8f5|r1b4k/pp2q1p1/3b3p/5r1Q/1PBBpp2/P6P/2P2PP1/R4RK1 w - -|h5h6
1377|P1|c6b6|8/8/pK6/2Pp4/PP1kp3/8/8/8 b - -|e4e3 c5c6 e3e2 b4b5 e2e1q
1377|c|c8d7|r3kbnr/pppbqppp/2n5/8/2B5/1Q3N2/PP1P2KP/RNB4R w kq -|h1e1 e8c8 e1e7
1377|d|c4b5|1rr3k1/3p1p1p/p1q1p1p1/1P6/N2P4/PQ2P1P1/7P/1R3RK1 b - -|b8b5 b3d3 b5b1 d3b1 c6a4
1377|e|d1d7|8/pkpR4/1p6/7p/1N4r1/2Q1Bb2/PPP2P2/2K5 b - -|g4g1 c3e1 g1e1 c1d2 e1d1 d2c3 d1d7
1377|im|a1a5|3q1rk1/5ppp/2p5/R3p2b/2p1B3/3PB2P/1bPQ1PPN/6K1 b - -|c4c3 d2e1 d8a5
1378|D1|f2e2|8/8/p7/Pp1p1k1p/1P1PpPpP/4P3/4K3/8 b - -|g4g3 e2f1 f5g4 f1g2 g4h4 f4f5 h4g5 g2g3 g5f5 g3h4 f5g6
1378|MasA|d2e3|3rr3/6k1/2p3p1/4p2q/P1N5/1PPpQP2/4n1PP/3RR2K b - -|h5h2 h1h2 e8h8 e3h6 h8h6
1378|Mk|e2b5|5r2/pbr1n2p/2qN2pk/1BP1Q3/1P6/5p2/P6P/R4RK1 b - -|f3f2 f1f2 c6h1
1378|Mv|d3f5|8/4q1b1/1pR4p/5Q2/P4ppk/8/5PPK/8 b - -|g4g3 f2g3 f4g3 h2g1 e7e1 f5f1 g7d4 g1h1 e1f1
1378|M|g7h8|r3rk1b/pp3p2/2p1b1p1/q2pP1B1/5P2/3B4/PPP3P1/2KR3R w - -|h1h8 f8g7 g5f6
1378|e|e6a6|5rk1/6p1/R6p/3pN3/1p1P3P/6P1/PP2K1b1/8 b - -|g2f1 e2d2 f1a6
1378|h|c8c2|6k1/pp3p1p/4p3/3p4/5P2/1P4P1/2r1bRnP/K5R1 w - -|g1g2 e2f3 f2c2
1379|MsO|h2h3|5rk1/p1p2qpp/b7/3pP3/4p1n1/1PN1P1QP/PBP3P1/R5K1 b - -|f7f1 a1f1 f8f1
1379|P3|b5b4|8/5P2/3p2K1/2k5/1p5R/8/8/5r2 w - -|h4h5 c5c4 h5f5 f1f5 g6f5 b4b3 f7f8q
1379|p|d4c5|1rq1k1nr/Q1p1bppp/4p3/2PpPb2/8/2P2N2/PP3PPP/RNB2RK1 b k -|b8a8 a7a8 c8a8
1380|M|b5c6|3R4/2p3pk/2P2r1p/5p2/2Q2P2/q7/7P/3R3K b - -|a3f3 h1g1 f6g6
1380|f|a7a6|r1bqkb1r/3p1ppp/pp2p3/1N6/2Q1P3/8/PPP2PPP/R1B1K2R w KQkq -|b5c7 d8c7 c4c7
1380|pk|b7b5|r4r2/5kp1/p2pp1p1/1p1p4/3P2PQ/q1P1PP2/2PK4/3R3R w - -|d1a1 a3b2 h1b1 b2b1 a1b1
1381|Mks|g1h2|4r1k1/p1QR2pp/2p2pqn/8/4r3/6BP/PP3PPK/3R4 b - -|h6g4 h3g4 g6h6 g3h4 h6h4 h2g1 e4e1 d1e1 e8e1
1381|M|d4b5|6k1/5pp1/3bp2p/pN2q3/PpP5/1Pn4P/2NQ1PP1/6K1 b - -|e5h2 g1f1 h2h1
1381|h|g2f4|r4rk1/1pp3bp/2n1q1pB/p4p2/2PppN2/3P1BPb/PP2PP1P/R1Q2RK1 b - -|g7h6 f4e6 h6c1
1381|i|g6e5|5r2/5rpk/p6p/Ppp1n3/3pPnB1/3P2B1/1PP3P1/R3R2K w - -|g4f5 g7g6 g3f4
1381|x|e8e7|8/Q3r1kp/4rpp1/1p3p2/1Pqp4/P6P/5PP1/2R1R1K1 w - -|a7e7 e6e7 e1e7
1382|3|d5c5|2r5/5k2/5ppp/2R5/1Pp3P1/2P5/2K4P/8 b - -|c8c5 b4c5 f7e6 c2d2 e6d5 d2e3 d5c5
1382|MO|f6g5|1rb2r2/p6R/7R/1p4k1/4B1p1/2P3P1/3q1PK1/8 w - -|h6g6
1382|MasA|g2g4|r4rk1/p1pn1ppp/1p1p4/3P1NP1/4PBq1/4K3/P6R/R7 w - -|f5e7 g8h8 h2h7 h8h7 a1h1 g4h3 h1h3
1382|MsC|g6c2|1rr3k1/p3R1pp/1p1Q1p2/8/3p4/P5P1/2q2nKP/4R3 w - -|d6e6 g8h8 e7e8 c8e8 e6e8 b8e8 e1e8
1382|M|h4e4|R7/5Qpk/1p6/2pP1pp1/2P1q3/2P3P1/5K1P/4r3 w - -|f7h5
1382|PqD1|c5b5|8/5p2/5Pp1/1K4Pp/1P4kP/8/8/8 b - -|g4h4 b5c5 h4g5 b4b5 h5h4 b5b6 h4h3 b6b7 h3h2 b7b8q h2h1q b8e5 g5h6
1382|e7|e4e5|8/8/3q4/4k1p1/p4RP1/7p/7P/5R1K w - -|f4f5 e5e6 f5f6 e6d7 f6d6
1382|m|f4f2|5rk1/6p1/6Qp/8/1P1q4/P2B4/5rPP/5RK1 w - -|g6h7 g8f7 f1f2
1382|vaf|f3f2|7r/1p3k2/1p2qpp1/3Np3/4Pn2/2P3RP/PP3Q1K/3R4 b - -|h8h3 h2g1 h3g3 f2g3 f4e2 g1g2 e2g3
1383|1|h4h3|8/8/8/2P3k1/5p2/5K1p/8/8 w - -|c5c6 h3h2 f3g2 f4f3 g2h2 f3f2 h2g2 f2f1r g2f1
1383|3|b3b5|7k/2R5/7p/1r1P4/p7/2p4P/2K5/8 w - -|d5d6 b5d5 d6d7
1383|D|e4d5|6k1/3R2p1/5p1p/3KpP2/pr6/4N1PP/8/8 b - -|b4d4 d5e6 d4d7 e6d7 a4a3 e3c2 a3a2 d7c6 e5e4
1383|M7|h6h7|8/7P/3r4/5pk1/8/5PK1/P2r4/1Q6 b - -|f5f4 g3h3 d6h6
1383|MqR|a4a3|r6k/1p3R2/1p2p2p/7N/8/p7/6PP/7K w - -|h5f6 a3a2 f7h7
1383|Mr|g2g8|6R1/p2k1p1p/8/2pq1p2/3b4/2PP3P/PP6/R1BQ1K2 b - -|d5h1 f1e2 h1h2 g8g2 h2g2 e2e1 g2f2
1383|Ms|a1g1|Q7/p5bk/7p/5r2/8/2Np4/PP2n1PP/6RK b - -|e2g3 h2g3 f5h5
1383|M|e4e3|3q3k/1RR5/4p1r1/p4r1p/3P1P2/1P2Q3/P6P/7K b - -|d8d5 e3f3 d5f3
1383|P5|f5e4|8/8/2KP4/8/4k3/2n1pN2/8/8 w - -|d6d7 e4f3 d7d8q
1383|p|a3a7|2rq1rk1/Q3ppbp/1p4p1/2nPn3/2P5/2N5/PP2BPPP/R1B2RK1 b - -|c8a8 a7a8 d8a8
1384|M2|f6f3|3r1bk1/5p1p/p5P1/1p2p3/8/PB1P1q1P/1PP2P2/2K3RR w - -|g6f7 g8h8 g1g8
1384|MO|f5g5|6k1/2b2pp1/5r2/2N3K1/1P4P1/8/P7/3R4 b - -|c7f4 g5h5 f6h6
1384|MvP|a7a8q|Q7/8/3pr3/3N2k1/R1P5/4ppb1/8/5K1R b - -|e3e2 f1g1 e2e1q
1384|Mx|e6e2|4r1k1/p1q2ppp/1p4B1/1Qp5/8/1P5P/P3rPP1/4R1K1 w - -|b5e8 e2e8 e1e8
1384|fq|b5a5|8/5pkp/6p1/R7/3K4/7P/1P4P1/2n5 b - -|c1b3 d4d5 b3a5 b2b4 a5b7 d5c6 b7d8
1384|if|h7h5|2k4r/1pp2p2/p1p1b3/2B3pp/1P2P3/5Q1P/1q3PP1/3R2K1 w - -|c5d4 b2c2 d4h8
1385|4|f5g5|8/8/6p1/P2pP1k1/2bB4/6K1/8/8 w - -|e5e6 c4b5 e6e7 g5f5 a5a6
1385|M2P|b2a3|2r3k1/4pp1p/3p2p1/3P4/7P/Pp3P2/2qQ2P1/K2R3R b - -|b3b2 a1a2 b2b1q
1385|MPr|a2a1q|1n6/5B1k/7P/1p4PK/2pP4/2P5/8/q7 w - -|g5g6 h7h8 g6g7 h8h7 g7g8q
1385|MfA|e1d3|5r1k/pQ5p/3p1q2/4p3/1P1nP3/3N2P1/P5P1/2RR2K1 b - -|d4e2 g1h2 f6h6
1385|M|a2d2|r6r/4p1k1/2p1P1p1/3p1p2/7R/p4BQ1/3q1PP1/4R1K1 w - -|g3e5 g7g8 e5h8
1386|6|f3e3|8/2p5/1p1p4/3P1K1Q/1PP5/4k3/8/4q3 w - -|h5e8 e3f2 e8e1 f2e1 f5e6 e1d2 e6d7 d2c3 d7c7
1386|MP|h2h1q|6k1/PR6/6p1/8/8/1KP5/8/7q w - -|a7a8q
1386|MxC|f3f6|3r1rk1/1pp4p/p4Rp1/4p3/1PP1P2Q/P7/4q1PP/5R1K b - -|e2f1 f6f1 f8f1
1386|MxsC|f8f7|7k/p1p2rpp/8/2Q5/8/3P2bb/PPP1KRP1/4N2q w - -|c5f8 f7f8 f2f8
1386|gvf|h3f1|4k2r/np1b1p2/1q2p1p1/3pP1Pp/1PrP1P2/5R2/2NQ3P/R4BK1 b k -|c4c2 d2c2 b6d4 g1g2 d4a1
1386|h|g7f7|r6k/p1p2R1B/1p3p2/3b4/8/2P1q3/1PQN4/2K3R1 b - -|e3g1 c2d1 g1d1 c1d1 d5f7
1386|if|f4e5|r3r1k1/5pp1/p1p5/1pN1q1p1/1Pb5/2P2P2/P1Q3PP/1B1R3K w - -|c2h7 g8f8 c5d7 f8e7 d7e5
1386|q1|e5f5|8/ppp5/8/3P1k1p/1PP2p1p/P4K2/6P1/8 w - -|c4c5 f5e5 d5d6 c7d6 c5d6 e5d6 f3f4
1386|zP1|f2g3|8/8/8/p6k/P3p1p1/1P2P1K1/8/8 b - -|h5g5 g3g2 g5h4 b3b4 a5b4 a4a5 b4b3 a5a6 b3b2 a6a7 b2b1q
1387|D|a6c6|2r3k1/5p2/2RB2pp/2pP4/2P5/2bbP3/3N1KPP/8 b - -|c8c6 d5c6 c3d2 c6c7 d3f5
1387|Mkds|a8f3|1n4k1/p1q2ppp/8/7r/8/PQ2BB2/1P3PPb/R4R1K b - -|h2g1 f3h5 c7h2
1387|gm|c4b5|r2q1rk1/3b1ppp/3p1b2/1Bp5/4P3/2N5/1PPQ1PPP/3R1RK1 b - -|f6c3 d2c3 d7b5
1387|q3|g3g4|8/8/1k5P/p5K1/5PP1/8/1p5r/1R6 b - -|a5a4 h6h7 a4a3
1388|D1|d4e4|8/8/7p/6k1/4K1P1/8/8/8 b - -|g5g4 e4e3 g4g3 e3e2 g3g2
1388|D|c3c7|Q7/1pR1kpp1/p7/4pn2/4b3/8/PPP2qPP/1R5K b - -|e7f6 a8d8 f6g6
1388|D|c8g4|r2qk2r/pp3ppp/2np1n2/2bNp3/2B1P1b1/5Q2/PPP2PPP/R1B1K1NR w KQkq -|d5f6 d8f6 f3g4 f6f2 e1d1 f2d4 c4d3
1388|M6|b2f6|8/p6k/5Qp1/P7/4qPP1/3pP2p/5K2/8 b - -|e4g2 f2e1 g2e2
1388|MasA|c2c3|3r3r/pk3pb1/1np3p1/3p4/3n4/Q1P5/P2P1PPP/1RB2RK1 b - -|d4e2 g1h1 h8h2 h1h2 d8h8
1388|MasA|f2f3|5k2/pp4p1/2r5/3Q4/5qb1/2P2P2/PP1Nn1PP/R4R1K b - -|f4h2 h1h2 c6h6 d5h5 h6h5
1388|MasA|g4e3|r4rk1/3p1ppp/pp6/3N4/2PbPP2/Pq2n3/1P2Q3/1RK4R w - -|d5e7 g8h8 h1h7 h8h7 e2h5
1388|MfsC|c7d7|2r3k1/qb1Q1ppp/8/1p6/4P3/1N2R3/1P3PPP/6K1 b - -|a7a1 b3a1 c8c1 d7d1 c1d1 e3e1 d1e1
1388|Mr|h1d5|r1b4r/1p1k1pp1/p2P3p/2pq4/3p4/6P1/PPPKQ2P/R1B5 w - -|e2e7 d7c6 e7c7 c6b5 a2a4 b5c4 b2b3 c4b4 c7b6
1388|MsA|f7g8|5rk1/pppn2pR/n2p4/5Nr1/3PP3/8/PPP5/2K2R2 w - -|f5e7 g8h7 f1h1 g5h5 h1h5
1388|MxC|f7f3|5r1k/1p4pp/p1b1p3/3pP1Pq/PQ1P4/4Br2/6PP/5RK1 w - -|b4f8 f3f8 f1f8
1388|M|d5d8|3Q1b1k/1p4pp/6rr/pP2Pp2/2P4q/4P2P/1P3PBK/3R2R1 b - -|g6g2 g1g2 h4h3 h2g1 h3h1
1388|Pq1|b2b4|8/8/8/pp5p/1P1K4/P5P1/6kP/8 b - -|a5b4 a3b4 g2h2 d4c5 h2g3 c5b5 h5h4 b5a6 h4h3 b4b5 h3h2 b5b6 h2h1q
1388|Pq1|f7f6|8/8/5p2/6Kp/5P1P/5k2/8/8 w - -|g5h5 f3f4 h5g6 f4g4 h4h5 f6f5 h5h6 f5f4 h6h7 f4f3 h7h8q
1388|i|c8a6|r4rk1/p4ppp/b2qp3/3pN3/4n3/4PN2/PP3PPP/2RQ1RK1 w - -|c1c6 d6b8 c6a6
1389|MasA|b2b7|3q2k1/pQ4pp/3p3r/5p2/P1PP1nb1/8/3N1PPP/R4RK1 b - -|f4e2 g1h1 h6h2 h1h2 d8h4
1389|MasA|h4g3|r4rk1/1p3ppp/p2p4/2pNn2R/2P1P3/P2P2qP/1P2Q1P1/R5K1 w - -|d5e7 g8h8 h5h7 h8h7 e2h5
1389|M|a1b2|r3r1k1/1pp2p1p/5p2/3P1N2/1p2P3/3Q4/1qPK2PP/3R4 w - -|d3g3 g8f8 g3g7
1389|cPr|e8d8|2kr4/RRb1r2p/P7/2p5/2P1p3/4Kp2/5P1P/8 w - -|a7a8 c8d7 a8d8 d7d8 a6a7 c7f4 e3f4 e7b7 a7a8q
1389|f|h4g6|rn3rk1/pp2q1p1/2p2nNp/3p4/3P1BP1/1QP1P2P/P4P2/R3K2R b KQ -|e7e4 e1g1 e4g6
1389|p|a2a3|3q1rk1/1p2ppbp/6p1/p1Pp1b2/1n3B2/PQ2PN1P/1P2BPP1/5RK1 b - -|f5c2 b3b4 a5b4
1390|M2|b1b8|1Rb1Q3/2bp1rp1/4p3/p1k1n1B1/3N4/7P/P5P1/7K b - -|f7f1 h1h2 e5g4
1390|M7|h2h4|3Q4/p4pkp/6p1/4P3/2P2PKP/1r6/1P6/8 b - -|h7h5 g4g5 b3g3
1390|Ms|c3d5|2r4r/3q1p1k/4pQp1/3nP1Rp/1p1p1B2/p2P1P1P/1bP2P1N/4R2K w - -|g5h5 g6h5 f6h6 h7g8 e1g1
1390|Pq3|a7a5|6k1/8/1K5p/R5r1/P7/8/8/8 b - -|g5a5 b6a5 h6h5 a5a6 h5h4 a4a5 h4h3 a6a7 h3h2 a5a6 h2h1q
1390|c7|h4h3|7r/R4pk1/1P6/6q1/8/3PR2p/5PP1/6K1 w - -|e3g3 h3h2 g1h1 g5g3 f2g3
1390|c|h4d4|8/5R2/2p5/1p1r4/1k1q4/3PQ3/6P1/6K1 w - -|f7f4 b4c3 f4d4
1390|dP|f6e4|2k5/r1p5/pb2P3/1p3Q1p/3qn3/8/PP3PPP/2R3K1 w - -|e6e7 c8b7 e7e8q d4f2 f5f2
1390|f|b4c5|4r1k1/4rnbp/1q4p1/p1P2b2/3p4/P1PPBP2/R2Q1RP1/2N2NK1 b - -|d4e3 c5b6 e3d2
1390|g|c8g4|r2q1rk1/ppp1bppp/5n2/3P2B1/3Q2b1/2Np1N2/PP3PPP/3R1RK1 w - -|g5f6 e7f6 d4g4 f6c3 b2c3
1390|q1|d2d3|8/8/8/3pk1p1/1p4P1/1P1K1P2/P7/8 b - -|e5f4 d3e2 d5d4 e2d3 f4f3 d3d4 f3g4
1390|s4|a7b8|bk6/8/2p3p1/1p1p1pPp/pP1P1P1P/P3KB2/8/8 w - -|f3h5 g6h5 g5g6 a8b7 g6g7
1390|v|c1e3|rnb1k2r/pp3ppp/1qpp1n2/4p3/4P3/3PBNP1/PPP2KBP/RN1QR3 b kq -|f6g4 f2g1 g4e3 e1e3 b6e3
1391|D|b5b6|8/3k1p2/1PN1p3/2KpP1p1/1P6/2P3P1/2r4P/8 b - -|c2c3 c5b5 c3c6 b6b7 d7c7 b7b8r c7b8 b5c6 d5d4
1391|MvC|f8f7|rn4k1/pp3rpp/2p4b/8/Q3N3/7b/Pq3PPP/3RK2R w K -|d1d8 f7f8 a4c4 h3e6 c4e6 g8h8 d8f8
1391|k|b7d5|3q2k1/p2n1p1p/1p1p1bpB/3b4/1P6/P1r2NP1/2B1QP1P/4R1K1 w - -|e2e8 d7f8 e8d8 f6d8 e1e8
1391|zD5|g7g8|5nK1/4kP2/6P1/1p6/p7/P1P5/1P6/8 b - -|f8g6 g8g7 g6f8
1392|MO|g4h3|2k5/ppp1R3/8/2PP2B1/1P5P/3n2pq/P4r2/R5K1 w - -|e7e8 c8d7 e8d8
1392|Mas|a1f1|2r4r/4qpk1/Qp2n3/2b1P3/4RB2/P5P1/1P4PN/5R1K b - -|h8h2 h1h2 c8h8 f4h6 h8h6 e4h4 h6h4 g3h4 e7h4
1392|MfL|b3a2|3Q4/p1pp1k2/1p2pbq1/n7/3P4/P1N1P3/K7/5RR1 b - -|g6c2 a2a1 a5b3
1392|M|e1d2|7k/p1p2p1p/1p2pN1Q/4P3/7P/2P2q2/PP1K4/R5r1 b - -|g1g2 d2c1 f3f1
1392|Pq6|f3g3|8/8/3K2p1/6Q1/8/6q1/1P4k1/8 w - -|g5g3 g2g3 b2b4 g6g5 b4b5 g5g4 b5b6 g3f2 b6b7 g4g3 b7b8q
1392|df6|g6h5|8/2p5/1p1pq2p/pP2p1pk/P1P1P3/4PPK1/4Q3/8 w - -|f3f4 h5g6 f4f5 e6f5 e4f5
1392|f|c6a5|3r2k1/1p3ppp/p7/n1B5/4p3/1B1b3P/PP3PP1/4R1K1 w - -|c5b6 a5b3 b6d8
1392|vd|e3f4|6r1/pkpp4/1pb1p3/5p1p/3P1P1P/2P5/PP1N1PP1/R4RK1 b - -|g8g2 g1h1 g2f2 d2f3 c6f3 h1g1 f2g2
1393|3|b2b3|7r/6R1/r2pkp2/2pRp2p/2P1P2P/1K4P1/P4P2/8 b - -|h8b8 b3c3 a6a3
1393|5|d4e6|8/4kpp1/4n2p/1pN5/p6P/2K3P1/P4P2/8 w - -|c5e6 e7e6 c3b4 a4a3 b4b5
1393|MasA|d2c4|2kr3r/p4pp1/2p5/4P3/2NP4/8/PP2nPPP/R4R1K b - -|h8h2 h1h2 d8h8
1393|MhC|c7c2|r1b2rk1/4bppp/p4n2/1p1Np1N1/4P3/4B2P/PPq2PP1/R2R2K1 w - -|d5e7 g8h8 g5f7 f8f7 d1d8 f6e8 d8e8 f7f8 e8f8
1393|Ms|b1c1|r5k1/5p1p/4pp2/8/8/qr3P2/1BRQ2PP/2K4R b - -|a3a1 b2a1 a8a1
1393|Pq1|c7c6|8/8/K1p5/2k5/P7/8/8/8 w - -|a4a5 c5b4 a6b6 c6c5 a5a6 c5c4 a6a7 c4c3 a7a8q
1393|mh|d8d3|rn3rk1/1b2bppp/p4n2/1p2pN2/8/2NqP3/PPB2PPP/R1B2RK1 w - -|f5e7 g8h8 c2d3
1393|m|d5c3|3r2k1/pp1r1ppp/1qp1p3/4P3/4BPP1/1Pn2Q2/P6P/3RR2K w - -|d1d7 d8d7 f3c3
1393|p|d8h4|r3kb1r/pbpn1ppp/1p1pp3/8/4N2q/3P4/PPP1BPPP/R1BQ1RK1 w kq -|c1g5 h4g5 e4g5
1393|vd|c3a4|2kr3r/1pqb1pp1/p1p1pn1p/8/N2QP3/6P1/PPP1B1PP/R4RK1 b - -|c6c5 d4c5 d7a4
1394|M|f1c1|8/1p4kp/3p2p1/p5Kn/P2Pr3/1P6/8/2R4R b - -|h7h6
1394|M|f4h5|r5k1/p1p4p/1bp3p1/3pP2N/8/2P2bn1/PP3P1P/R1B2RKQ b - -|g3e2
1394|M|f8h8|r2q3r/pp4k1/4p3/3pNbpQ/1b1P4/2n5/PPP2PK1/2R4R w - -|h5f7
1394|h|d7b5|r3kb1r/1pp1pppp/5n2/1b6/P7/3pPN2/1B1P1PPP/RN3RK1 w kq -|a4b5 a8a1 b2a1
1394|h|f8d6|r2qk2r/5ppp/p1nbbn2/3pN3/2pP4/2N1B2P/P1P1BPP1/R2Q1RK1 w kq -|e5c6 d8c7 c6e5
1394|i|d8a8|r6r/1pkqb2p/2p1pp1n/3p2pP/3P2P1/PQN1P3/2PN1P2/1R2K1R1 w - -|b3b7 c7d8 b7a8
1395|Mr|e7f5|2rqkb1r/p2b2pp/1pnQ4/4pn2/8/1NP1BB1P/PP3PP1/R4RK1 w k -|f3h5 g7g6 h5g6 h7g6 d6g6 e8e7 e3g5
1395|MsB|g8h8|2kr3r/1p1nbp2/1pp5/3p1bp1/N2P4/P3P1B1/1P2BPP1/2R2K1R w - -|c1c6 b7c6 e2a6
1395|e|f1d1|rnb1k1nr/pp3pp1/2p3q1/2N4p/8/4PQ2/PPP2PPP/RNBR2K1 b kq -|c8g4 f3f4 g4d1
1395|gadc|a7d4|8/4rkpp/2p2q2/3prb2/3Q4/2P1RPP1/PP1N3P/4R1K1 b - -|e5e3 e1e3 f6d4 c3d4 e7e3
1395|g|f8b8|rr4k1/5pp1/2bqpn1p/3pn3/8/PN4P1/1B2PPBP/2RQR1K1 w - -|b2e5 d6e5 c1c6
1395|p|g7g5|r3k1nr/pp2bp2/2n1p2p/2ppP1p1/5PPq/2PPBQ1P/PP6/RN1K1B1R w kq -|e3f2 g5f4 f2h4
1395|qh|b5b6|8/8/1P6/K1b5/4p3/4R3/k7/8 b - -|c5e3 b6b7 e3f4 a5b4 e4e3 b7b8q f4b8
1396|D5|d8f7|8/1pkP1n2/5N2/3K4/8/8/8/8 w - -|d5e6 f7d8 e6e7 d8c6 e7e8
1396|McsC|h5f7|5b1k/5Q1p/pq3p2/4pN2/1p6/8/PPr2PPP/5RK1 b - -|b6f2 f1f2 c2c1 f2f1 f8c5 f5e3 c5e3 g1h1 c1f1
1396|M|f6g7|4Q3/1p4Pk/2p4p/2R3n1/3B2q1/3P4/5RPK/r7 b - -|g4h4
1396|M|f7f8|5kq1/Q6p/5p2/p2p1P2/P1p1b3/2b3B1/Br4PK/8 w - -|g3d6 f8e8 a7e7
1396|Pq1|d5e6|8/8/1k2K1p1/1p3p1p/5P1P/P4P2/8/8 b - -|b6a5 e6f6 a5a4 f6g6 a4a3 g6f5 b5b4 f5g5 b4b3 f4f5 b3b2 f5f6 b2b1q
1396|afs|g8f7|2r5/5kp1/ppb1N2p/3pP3/4p3/8/P4PPP/2R3K1 w - -|c1c6 c8c6 e6d8 f7e7 d8c6
1396|p|h1h6|6k1/3r1p2/6pQ/5bP1/5P2/4K3/8/8 b - -|d7d3 e3e2 d3h3 h6h3 f5h3
1396|s|f5f4|3r3r/pp3k1p/2pBb1p1/3nP1Q1/2B2p2/5P2/1q3P1P/2R1K1R1 w - -|c4d5 b2c1 e1e2 c1c2 e2f1 c2d3 f1g2
1397|MU|f7f6|r1b4k/ppp4p/1q1p1rpR/8/4P3/5PK1/4N1P1/7R w - -|h6h7 h8g8 h7h8 g8f7 h1h7 f7e6 h8e8
1397|Ms|e5a1|5rk1/1R3ppp/8/8/p7/5Q2/P5PP/q1r2R1K w - -|f3f7 f8f7 b7b8 c1c8 b8c8 f7f8 c8f8
1397|Pq3|h5a5|8/6p1/1kp5/r7/2KP4/2P5/R7/8 w - -|a2a5 b6a5 c4c5 g7g5 c5c6 g5g4 d4d5 g4g3 d5d6 g3g2 d6d7 g2g1q d7d8q
1397|mc|c4c6|3r1bk1/p4pp1/1qQ4p/8/PP2N3/3rP1P1/5P1P/1RR3K1 b - -|d3d1 g1g2 b6c6 c1c6 d1b1
1397|p|e8c7|5bk1/1pn2p1p/2p3p1/pqP5/8/P3BB1P/1PQ2PP1/6K1 w - -|f3e2 b5e2 c2e2
1397|r|f5e6|3R4/6pp/4k3/4r3/1pp1n3/6P1/7P/5RK1 w - -|d8e8 e6d6 f1d1 e5d5 e8d8
1397|s|b4b3|2r3k1/5ppp/4p3/qP1p4/3P4/1Rp2B2/2Qp1PPP/6K1 b - -|a5a1 b3b1 a1b1 c2b1 c3c2 b1c2 c8c2
1398|1|a6b5|8/1p6/2p2k1p/PpP2p1P/2P2K2/8/8/8 w - -|c4b5 c6b5 c5c6
1398|1|e3f3|8/6p1/6p1/3pk3/p1p3PP/P1P2K2/1P6/8 b - -|d5d4 c3d4 e5d4 f3e2 c4c3 b2c3 d4c3
1398|2f|f3f7|rr4k1/2q2Rpp/3b4/p7/4n3/1B2B2P/1PP3P1/R4QK1 b - -|d6h2 g1h1 e4g3 h1h2 g3f1
1398|3|c5c6|8/2RPk3/2P5/8/8/p7/2r3P1/7K b - -|a3a2 c7a7 c2c1
1398|3|d7c7|2r5/2k5/3R4/3K2p1/4pp2/5P2/7P/8 w - -|d6c6 c7d7 c6c8 d7c8 d5e4 c8d7 e4f5
1398|D3|f4e4|8/7p/3p4/2r5/2k1K2P/2P1R3/8/8 b - -|c5e5 e4f4 e5e3 f4e3 c4c3 e3e4 c3c4
1398|D|e2g3|r3k2r/pp3ppp/3p1n2/8/8/3PP1Nq/PP3P2/R1BQ1RK1 b kq -|f6g4 d1a4 e8f8 a4g4 h3g4
1398|MxC|c8c4|6k1/5ppp/b3p3/p7/2rq4/1Q5P/P4PP1/2R3K1 w - -|b3b8 a6c8 b8c8 c4c8 c1c8 d4d8 c8d8
1398|e3|e6f5|r7/8/8/5Kpk/8/8/1P6/4R3 b - -|a8f8 f5e4 f8e8 e4d3 e8e1
1398|kfr|e5d4|r4r2/8/p1q1N1kn/1pp5/3b4/3P3Q/PPP5/R3R1K1 w - -|e6d4 c5d4 e1e6 c6e6 h3e6
1398|v|d8f6|r4r1k/1pp3Rp/p4q2/8/P3b3/1BQ1n2P/1PP2P2/R3K3 w Q -|g7g8 f8g8 c3f6
1399|5|c6b5|6k1/5p2/1N4p1/1K6/p4PP1/1n5P/8/8 b - -|a4a3 b5c4 a3a2
1399|M5|c8b6|8/5k2/1N3p2/1n3K2/5PP1/7P/8/8 b - -|b5d6
1399|MU|f2b6|2r3nr/p4pkp/1q4p1/3Q4/2B2B1b/8/P5PK/5R2 w - -|d5f7
1399|Ms|c5c7|3r1r1k/p1R4p/4Q1p1/8/8/8/Pq3PPP/5RK1 b - -|b2f2 f1f2 d8d1 e6e1 d1e1 f2f1 e1f1
1399|af|d7d4|3r2k1/pp3rpp/2p2p2/2N2P2/2Qq4/8/PP4PP/4R1K1 w - -|c4d4 d8d4 e1e8 f7f8 e8f8 g8f8 c5e6 f8e7 e6d4
1400|5|d2e4|8/1N6/5p2/p1P1pPk1/4n2p/7P/6K1/8 w - -|c5c6 g5f5 c6c7
1400|Mas|h2g1|6k1/4Q3/2p4p/3p2p1/3P2qr/2P1PpP1/P4P2/1R4K1 b - -|h4h1 g1h1 g4h3 h1g1 h3g2
1400|Mv7|g5g6|8/p4R2/1p4kp/2p1PR2/6P1/1P4qP/P2r4/7K w - -|f5f6 g6g5 f7g7 g5h4 f6h6
1400|M|f1c1|2r4k/pprN1Qpp/4p3/3p2B1/1P1qn3/P7/5PPP/1RR3K1 b - -|c7c1 b1c1 c8c1 g5c1 d4d1
1400|ds|e8d8|3r2k1/pp3n1p/2p3p1/2P2p2/1P6/P3qb1P/4B1P1/3QR2K w - -|d1d8 f7d8 e2c4 g8f8 e1e3
1400|i|g2g1q|6rk/3b3p/3N4/2pPp3/2Q1Pp1q/5P2/2R1K3/R5q1 w - -|d6f7 h8g7 a1g1
1400|mh|b2b8|1R3rk1/6pp/2b5/P7/2P5/2n1pN2/4B1PP/5RK1 b - -|c3e2 g1h1 f8b8
1400|p|h4g3|2r2rk1/5pp1/p2p4/1p2pP2/4P3/PB1P1Qpq/1PP2K1P/7R w - -|h2g3 h3h1 f3h1
1400|q|h2d2|3k3b/3P1p2/5p2/pB2pP1p/Pp2P1p1/1P6/3r4/1K4R1 w - -|g1c1 d2d7 b5d7
1400|r|b3b7|5k2/pQ5p/2pq1P2/4r3/3p4/5R2/PP6/5RK1 b - -|e5g5 g1f2 d6h2 f2e1 g5e5 e1d1 h2e2 d1c1 e5c5
1400|zq1|h2h4|8/8/3p1k2/p1pP1p1p/2P2K1P/P7/1P6/8 b - -|a5a4 f4f3 f6e5 f3e3 f5f4
1400||c5f8|r1bqrbk1/ppp2ppp/2n5/3n4/2BP4/5N1P/PP3PP1/RNBQR1K1 w - -|e1e8 d8e8 c4d5
1401|Mas|c2d2|5rk1/1p1n1pp1/p3p3/3pP2Q/5q2/8/PP1r4/3R2RK w - -|g1g7 g8g7 d1g1 d2g2 g1g2 f4g3 g2g3
1401|Mc|g7g6|4rrk1/pp1q1p2/6p1/3B3R/3P3b/3Q3P/PPPB2P1/6K1 w - -|d3g6
1401|Mrs|e3e2|5rrk/4Q3/5p2/4pqp1/R5Rp/2P4P/P3p1PK/8 w - -|g4h4 g5h4 a4h4 f5h5 h4h5
1401|afrs|c5c4|8/p1k1N1pp/5r1r/1p6/2p2n2/2P2R2/PP3P2/R5K1 w - -|f3f4 f6f4 e7d5 c7c6 d5f4
1401|c|f8e7|r1b1k2r/pp2bppp/2p5/3P4/8/2p5/PP4PP/RNB1R1K1 w kq -|d5d6 c8e6 d6e7 c3b2 c1b2
1401|e|f6g6|8/pbp5/1p2p1k1/3r2p1/6P1/1P3R2/P1P3P1/2K2B2 w - -|f1d3 g6g7 d3e4 d5d4 e4b7
1401|im|f8c5|r3k1nr/pp3ppp/4p3/q1bpn3/8/2N1B3/PPP1BPPP/R2QK2R w KQkq -|e2b5 e5c6 e3c5
1401|kc|d6d3|3k3r/1p3pp1/p4n2/4nP2/6P1/2Pqp3/PP4RP/1R1Q2K1 w - -|d1d3 e5d3 b1d1
1401|k|g3d3|4r3/6k1/p4pp1/8/3Pq3/2PQ3P/P2R2P1/6K1 b - -|e4e1 g1h2 e8e3 d3e3 e1e3
1401|zq1|a7a6|8/8/p7/1p3Kp1/P5Pk/1P6/8/8 w - -|a4b5 a6b5 b3b4 h4g3 f5g5
1401||c3a1|r1b2r1k/1pp2Bp1/1pn4p/7Q/1P2P3/P2P3P/6P1/q1B2RK1 w - -|c1h6 a1f1 g1f1 f8f7 h5f7
1401||e7g7|r1b2rk1/pp4q1/2p1p1B1/3p3Q/P1n2PN1/8/2P3PP/R6K w - -|g4h6 g7h6 h5h6
1402|6|a1e5|8/8/7P/3kq1Q1/8/4K1p1/8/8 w - -|g5e5 d5e5 h6h7
1402|MD3|f3e3|6k1/1R5p/4p1pP/4KpP1/5P2/4r3/1p6/8 w - -|e5f6 b2b1q b7b1 e3c3 b1b8 c3c8 b8c8
1402|MP|a8e8|4rk1r/pp1P2p1/2p4p/2P3qn/8/8/PP3PP1/R3R1K1 w - -|d7e8q
1402|af|c8c5|6k1/5rpp/1R3p2/2r5/3N4/6P1/5P1P/6K1 w - -|b6b8 f7f8 b8f8 g8f8 d4e6 f8f7 e6c5
1402|d|g4h3|r1b1r1k1/pp2q2p/2p2pp1/4nn2/3N4/1P2P2Q/PB2BPPP/R2R2K1 b - -|f5d4 e3d4 c8h3
1402|vr|h7e4|8/p3kp2/3r1q2/4r3/4B2P/Q3PP2/P4P2/6RK b - -|f6h4 h1g2 e5g5 g2f1 h4h3 f1e2 g5g1
1403|4|f8c5|8/8/p7/2B3p1/PPk1pbP1/7P/4K3/8 b - -|a6a5 c5f8 a5b4
1403|M7|a7a8q|Q4R2/5ppk/8/5p2/8/4P1p1/1r4rP/2R2K2 b - -|b2f2 f1e1 g2g1
1403|MU6|f3f4|8/1p3kp1/2pQ3p/2P1Pp2/p4K2/Pq4P1/1P5P/8 b - -|g7g5 f4f5 b3f3
1403|M|a6f1|r4r1k/p3N2p/1p2Q1p1/8/1P2P3/P1n3P1/2Pq1PBP/R4bK1 w - -|e6e5 f8f6 e5f6
1403|M|b8a8|k3r3/pp6/1b6/2pN2p1/2P1P3/8/5qPQ/4R2K w - -|d5b6 a7b6 e1a1 f2a2 a1a2
1403|P1|d4e4|8/8/4K1p1/3pPpP1/4k3/8/8/8 w - -|e6f6 d5d4 e5e6 d4d3 e6e7 d3d2 e7e8q
1403|Ph5|a4a3|4n3/3K4/2P5/1k2Np2/5P2/p7/8/8 w - -|d7e8 a3a2 c6c7 a2a1q c7c8q
1403|f7|g5a5|3k4/7R/4q3/R6P/2p2P2/1P1p2P1/P4P2/6K1 b - -|e6e1 g1g2 e1a5
1403|iq|h7g8|b1r3k1/P1P3p1/4p3/5p1p/3Pp3/4P3/2RK1PPP/8 w - -|c2b2 g8f7 b2b8 c8c7 b8a8
1403||c6e5|2k1rb1r/ppp2ppp/4q3/3nn3/Q7/1P5P/PBPP1PP1/RN2R1K1 w - -|e1e5 e6e5 b2e5
1403||g6f7|r7/3RPk2/5p2/7p/pbP4P/8/6K1/8 w - -|d7d8 f7e7 d8a8
1404|M2vC|g4g6|r4rk1/4p1b1/1q1p2Q1/p6N/2pnP2N/P1P5/6PP/R1B2RK1 b - -|d4e2 g1h1 f8f1
1404|Ms|f6e4|6rk/1p3ppp/p1p1q3/4p1Q1/1P2n3/P5RP/5PP1/3R2K1 w - -|g5g7 g8g7 d1d8 e6e8 d8e8 g7g8 g3g8
1404|d|d1d6|r5k1/p2BBppp/1b1R1n2/4p3/4P3/1P3NP1/5r1P/R5K1 b - -|f2a2 g1h1 a2a1
1404|gac|f4f6|5r1k/2pR3p/1b3rp1/8/8/p1Q4P/6PK/8 w - -|d7d8 h8g7 d8f8 g7f8 c3f6
1405|McP|c3c2|r6k/1p2P2n/7Q/2p4p/3b4/8/2q3PP/5R1K w - -|f1f8 a8f8 e7f8q
1405|Mf|h1h3|2r2rk1/1b1p1p1p/p3pQ1P/8/4P3/2pR1PqR/P1P3P1/2K2B2 b - -|g3e1 d3d1 e1e3 c1b1 e3b6 f1b5 b6b5 b1a1 b5b2
1405|Ms|e4g3|6kr/1pp3p1/p6q/4p3/3n2Q1/3P2N1/PPP2RP1/R5K1 b - -|h6h2 g1f1 h2h1 g3h1 h8h1
1405|M|c4e6|3N1b1r/2p3pq/3pQnk1/8/5B2/2P1Pp2/PP4P1/RN3RK1 b - -|h7h1 g1f2 h1g2 f2e1 g2e2
1405|M|d6c6|rnbq1b1r/p4Qpp/2k2p1n/2B5/P1BPp3/1P2P3/5PPP/RN2K2R w KQ -|c4b5
1405|cD6|f2d4|5Q2/6K1/7p/8/3q2P1/8/1k6/8 w - -|f8f6 d4f6 g7f6
1405|p|b4b3|1r6/5pkp/6p1/2R5/3p1P2/1p1Pq1P1/1Q2P1KP/8 w - -|c5e5 e3d2 b2d2
1405|v|f8d8|3r4/1R1R1pkp/5bp1/p1B1p3/2P1P3/1P3P2/5PKP/1q6 w - -|d7f7 g7g8 f7f6
1406|4|d3c4|8/8/1p6/bP2p3/P1BpPk2/6p1/4K1P1/8 b - -|f4e4 c4d3 e4f4
1406|Mf|a6c8|2Q3k1/p4p1p/2p3p1/8/4P3/2N5/PP1r1qrP/2R3RK b - -|g8g7 c8h3 g2h2 h3h2 f2h2
1406|Mk|d4b2|rn2kb1r/p1p2ppp/1p2p3/6B1/8/3B1P2/PqPQ1P1P/R3K2R w KQkq -|d3b5 c7c6 d2d8
1406|afs|c2e4|6k1/2q4p/pp2b3/2p1b3/2P1Q1n1/1P2P3/P4PP1/3R1NK1 b - -|e5h2 f1h2 c7h2 g1f1 h2h1 f1e2 h1d1 e2d1 g4f2 d1e2 f2e4
1406|d4|e7f6|8/5p1p/1pb1pkp1/p1p5/P1P1P1PP/1P6/5PBK/8 w - -|e4e5 f6e5 g2c6
1406|d|f2e3|1k1rr3/1p3ppp/p7/8/1R1Pn1P1/P3KBP1/P5P1/7R b - -|e4g3 e3d3 g3h1 b4b7 b8c8
1406|f|h5g4|r4r1k/5Rbp/1p2p3/p3P3/1q1P2Q1/4B3/6PP/5RK1 b - -|f8f7 f1f7 b4e1 f7f1 e1e3
1406|m|d6f7|r1br2k1/2b2Np1/p4n1p/1p1p4/3N1B1P/2P3P1/PP2RP2/2K1R3 b - -|c7f4 g3f4 g8f7
1406||c6e5|r3kbnr/ppq2ppp/4p3/2ppn3/6b1/2PP1N2/PP1NQPPP/R1B1KB1R w KQkq -|e2e5 c7e5 f3e5
1406||h4h5|2r2r2/3n1pkp/1p2q1p1/pB2p2P/1n2P1P1/2N1QP2/PP6/1KR4R b - -|c8c3 c1c3 e6a2
1407|3|a4a5|8/8/8/P4kp1/5p2/4pK1p/2R5/8 b - -|g5g4 f3e2 h3h2
1407|MsE|e8g6|r5rk/1pp3bp/3p2q1/p1nPppN1/2P1n2Q/1P5P/PB3PPN/R4RK1 w - -|h4h7 g6h7 g5f7
1407|M|e5g3|6k1/1p3p2/2bq3p/2p2Qp1/8/6bP/2B3P1/4R2K w - -|f5h7 g8f8 h7h8
1407|c3|e4e6|8/p1R1P2p/4r1k1/2p2p2/8/8/8/5K2 w - -|c7c6 g6f7 c6e6
1407|f|d6b7|1k1b2rr/1N1p2q1/1p2p2n/p3p3/P3P3/2PBQ3/1P1B1RPP/R5K1 b - -|h6g4 b7d8 g4e3
1407|i|f1e1|rn3k2/3p1pp1/bpp4p/p2qPN2/8/2P3P1/P1Q2P1P/R3R1K1 b - -|a6d3 c2a4 d3f5
1407||h5h4|2r3k1/p4p1p/3P4/1BP5/1P5r/4PP2/4K3/6Nb w - -|d6d7 c8f8 c5c6 h4b4 c6c7
1408|1|f2f4|8/p7/4k1p1/5p1p/5P1P/1P4P1/P5K1/8 b - -|e6d5 g2f3 d5d4 b3b4 d4c4 b4b5 c4b5
1408|1|h8g7|8/p5kp/3p4/2pPpp2/P6K/1P1P2P1/7P/8 w - -|h4g5 e5e4 d3e4 f5e4 g5f4 e4e3 f4e3
1408|3|f2f5|8/8/3kp3/3p1rRp/7P/2P1K3/6P1/8 w - -|g5f5 e6f5 e3f4 d6e6 f4g5
1408|M2fH|h6g5|4rr2/ppq4k/6n1/2ppP1pN/5P2/3P4/PP4P1/2KR3R w - -|h5f6 h7g7 h1h7
1408|Mas|c3c5|7k/2R5/3r1b1p/p1QPpPrq/4Pp2/P7/5BPP/6RK b - -|h5h2 h1h2 g5h5 f2h4 h5h4
1408|M|g4d1|r2qkbnr/ppp3pp/2np4/4Np2/P1B1P3/2N5/1PPP1PPP/R1BbK2R w KQkq -|c4f7 e8e7 c3d5
1408|c|f1f2|8/4p1kp/6p1/8/2b1P1P1/4P2P/r4R2/3B2K1 b - -|a2a1 f2d2 c4b3
1408|e|a2e6|2R5/4k1rp/p2rB2R/1p2p1q1/4PpP1/P4K1Q/1P6/8 b - -|d6d3 f3f2 d3h3 h6h3 e7e6
1408|e|b7d5|r3q3/4kr2/p3pp2/2pb4/2B5/P2P1Q2/1P3PP1/2K4R w - -|c4d5 e6d5 h1e1 e7f8 e1e8
1408||f3h4|r3rnk1/pp4pp/2pb2q1/5b2/3PR2N/3Q4/PPB2P1P/R1B2K2 b - -|f5e4 h4g6 e4d3
1408||h8d8|3r4/pp2kp2/2p1p1p1/5n1p/8/1P3P1K/P2B1P1P/3R4 w - -|d2g5 f7f6 g5f6 e7f6 d1d8
1409|Ma|d2c2|8/5ppk/2p3p1/2q2p2/Q7/4nP1P/P1r3P1/1R5K w - -|a4h4 h7g8 b1b8 c5f8 b8f8 g8f8 h4d8
1409|Mr|f5f6|1k6/1pr5/pR3P1R/P3N3/3p2r1/3Pn3/8/7K b - -|c7c1 h1h2 g4g2 h2h3 c1h1
1409|g|h2h3|r2q1rk1/1pp2p1p/3p1pn1/p1b5/4P1bB/5N1P/PPP1BPP1/R2QR1K1 b - -|g4f3 e2f3 g6h4
1409|p|c1d2|r1bq1rk1/pp2b2p/2p5/4p3/3PQ3/2P1PN2/PP1B2PP/R4RK1 b - -|c8f5 e4e5 e7d6 e5f5 f8f5
1409||f1h1|r4rk1/ppp2pp1/3p3p/4p3/3bP1nq/1B1P4/PPP1NPK1/R1BQ3R b - -|h4f2 g2h3 f2f3
1410|3|c6c4|8/8/6p1/5p1p/2rk4/5P1P/5KP1/2R5 w - -|c1c4 d4c4 f2e3 c4d5 e3f4 d5e6 f4g5
1410|MasA|b4b2|r4r1k/pp2Nppp/1b6/6BQ/3nR3/6P1/Pq3P1P/6KR w - -|h5h7 h8h7 e4h4
1410|MasA|c1g5|2kr3r/pp4p1/3p4/4pbB1/2Bn4/3P4/PP3PPP/1R3RK1 b - -|d4e2 g1h1 h8h2 h1h2 d8h8 g5h4 h8h4
1410|M|c7b6|8/pp2Q3/1kp4p/4p3/1P4P1/b1q4P/2P5/1K6 w - -|e7d8 b6b5 d8a5 b5c4 a5c5
1410|M|g1f1|5rk1/p4p2/3p3R/3Pp1p1/8/P2Q2qP/6r1/2R1NK2 b - -|g2f2
1410|P3|g6g5|8/RP6/2K2p2/6kp/6p1/8/1r6/8 w - -|a7a5 g5h4 a5b5 b2b5 c6b5 g4g3 b7b8q
1410|c|c5f5|8/5p2/5k2/5qp1/1p6/3R3P/3KBP2/8 w - -|d3f3 f5f3 e2f3
1410|d|f4h6|4qrk1/2p2pp1/rb5Q/1N2p3/P5R1/8/P1P2PPP/R5K1 b - -|b6f2 g1f2 a6h6
1410|e6|g7h6|8/4Q3/3p2pk/p1p5/P1P1PPP1/1p6/5K2/7q w - -|g4g5 h6h5 e7h7 h5g4 h7h1
1410|fD|d3d5|2r1r1k1/pp3p2/5b1p/2PR2pq/2n2P2/1NP2NPP/PP2P1K1/2Q1R3 b - -|c4e3 c1e3 e8e3 g3g4 h5g6
1410|gm|e5c6|3rr3/p5kp/2NR4/1pPb4/4p2P/8/PPP3P1/2KR4 b - -|d8d6 c5d6 d5c6
1410|m3|b3a4|6k1/5p2/4pPp1/1p2K2p/P2P4/r3R2P/5PP1/8 b - -|a3e3 f2e3 b5a4
1411|d|e7h4|r2q1rk1/pp1n1ppp/4p3/2ppP3/6Pb/2PbP1BP/PP1N1PB1/R2QR1K1 w - -|g3h4 d8h4 d2f3 h4e7 d1d3
1411|e6|a8c6|8/5pk1/2Q1p3/2P3pp/8/5KP1/P4P1P/5q2 b - -|f1h1 f3e2 h1c6
1411|ev|g4g6|8/8/1p4r1/p1k5/P4p2/1R3Np1/6K1/8 w - -|b3b5 c5d6 b5b6 d6d5 b6g6
1411|f|c6c2|5r1k/p1R3pp/8/4p3/5r2/1P1P3P/P1Qq2P1/R6K b - -|f4f1 a1f1 f8f1 h1h2 d2f4 g2g3 f1f2 c2f2 f4f2
1411||c3g7|r3r1k1/p4pb1/2p3pQ/8/1p2P2R/5bB1/2q2N2/5RK1 w - -|h6h7 g8f8 g3d6 e8e7 d6e7 f8e7 h7g7
1411||f5h3|8/6pp/8/8/4nb2/5k1Q/4r3/R4K2 b - -|e4g3 h3g3 f4g3 a1a3 e2e3 a3e3 f3e3
1412|MsB|g6f5|2kr1qnr/pp1n2p1/2p1R3/2bp1bPp/5B1P/2N2P1N/PPPQ2K1/5B1R w - -|e6c6 b7c6 f1a6
1412|Ms|c2d3|r5k1/ppp2ppp/1b2q3/3pPb2/4nP2/1N1P4/PP1BQ1PP/R4R1K b - -|e4g3 h2g3 e6h6 e2h5 h6h5
1412|Mv7|h8h2|Q7/5pp1/4p1k1/6p1/6K1/2P1P1P1/5r1R/8 b - -|f7f5 g4h3 g5g4 h3h4 f2h2
1412|M|g8h7|1R6/5r1k/3pN2p/3P4/2n3p1/4B1b1/6Br/6K1 w - -|g2e4 f7f5 e4f5
1412|f|d3d4|2r1k2n/4p2p/p2pq1p1/3Nn3/3Q4/P3PPPp/7K/2R2R2 b - -|c8c1 f1c1 e5f3 h2h1 f3d4
1412|q1|f2e3|8/6p1/7p/2Kp1p2/3P4/4k3/6PP/8 w - -|c5d5 f5f4 d5e5 g7g5 d4d5 g5g4 d5d6 g4g3 h2g3
1412|v|h6h7|5r2/7R/4kp2/p2Np3/4K3/bP5P/P4PP1/8 b - -|f6f5 e4d3 e6d5
1412|z3|h4g4|8/5p2/5Pk1/5r2/5RK1/8/8/8 b - -|f5f4 g4f4 g6f6
1412||c3b4|8/2R4p/5kp1/pp6/1b3B2/3q4/P5PP/2R4K w - -|c1c6 f6f5 c7f7 f5e4 c6e6 e4d4 f7d7
1413|M7|d3e2|8/8/8/8/8/6Q1/2rrk1P1/6K1 w - -|g3f3 e2e1 f3f1
1413|ML|c4c3|3R4/1p3p2/p1b1p1kp/6pN/6P1/2r2P2/P4K1P/8 w - -|d8g8 g6h7 h5f6
1413|Mr3|d6d7|1r4k1/R2R3p/4p1p1/5p2/3P1PP1/P1r4P/8/6K1 b - -|b8b1 g1f2 b1b2 f2e1 c3c1
1413|M|d7f6|r3r3/ppp2p1p/5Npk/3P1b2/8/1P5P/PQPNB1q1/R2K1R2 b - -|g2e2 d1c1 e2e1 f1e1 e8e1
1413|ad|d6e5|r1bqk2r/bpp2ppp/p4n2/3Np1B1/1PP1P3/8/P1P2PPP/R2QK2R w KQkq -|d5f6 g7f6 d1d8 e8d8 g5f6
1413|a|g7g6|r4rk1/pp1b3p/2n1p1p1/7Q/6PP/3B1q2/PpP2P2/1K1R3R w - -|d3g6 f8f7 g6f7 f3f7 h5f7 g8f7 d1d7
1413|e|d2e3|7k/Q5pp/8/p7/1N6/P1P1KP2/6qP/8 b - -|g2g1 e3d3 g1a7
1413|f|h7h6|r5k1/pp3pp1/4bn1p/1B6/3R4/4B3/Pr3PPP/3R2K1 w - -|d4d8 a8d8 d1d8 g8h7 b5d3 g7g6 e3d4 b2d2 d4f6 d2d1 d3f1 d1d8 f6d8
1413||f2f3|r4rk1/1pp1n3/p1p4p/5bp1/2NqN3/3P1P1P/PPP3P1/R2QK2R b KQ -|f5e4 d3e4 d4c4
1414|1|g6g5|8/8/2k5/p1P2pp1/P2K2p1/6P1/7P/8 w - -|d4e5 f5f4 g3f4 g5f4 e5f4
1414|Mc|d3e1|5rk1/3r1pp1/p2p3p/1q5P/3PN3/2P2P2/PPQ5/1K2n1R1 w - -|e4f6 g8h8 c2h7
1414|Miv3|e1h1|1k5r/p1p2p2/2p5/2P5/5p2/2P4r/PP3PK1/1R5R b - -|f4f3 g2f1 h3h1
1414|Pq1|d6d5|8/8/7p/2pk4/1p3KP1/1P6/P7/8 w - -|f4f5 c5c4 b3c4 d5c4 f5g6 c4c3 g6h6 c3b2 g4g5 b2a2 g5g6 b4b3 g6g7 a2a1 g7g8q
1414|acfrs|e2d2|6k1/pp4p1/2p1p3/6n1/2PPr3/3Q4/PP1K4/8 b - -|e4d4 d3d4 g5f3 d2e3 f3d4
1414|ah|b5b4|R1Rb1n2/1p4k1/p2p1p2/P3pB1p/1q2P3/6P1/1B5P/6K1 w - -|c8d8 b4e1 g1g2 e1e2 g2h3 e2f1 h3h4 f8g6 f5g6 g7g6 d8g8
1414|g|e6h3|r3r1k1/1pq1ppb1/p1p3p1/6P1/3PNn2/5B1b/PPP2P2/2BRRQK1 w - -|c1f4 c7f4 f1h3
1414|hD|g5g6|8/7k/4K1Q1/7p/8/8/8/8 b - -|h7g6 e6e5 g6g5 e5e4 g5g4 e4e3 g4g3 e3e2 g3g2
1414|m|e2c4|r3k2r/ppp1nppp/3pb3/3n4/2BP4/2N2N2/PPP2PPP/R4RK1 b kq -|d5c3 c4e6 c3e2 g1h1 f7e6
1414|v|g7g6|6k1/5p2/3q2pp/p2P4/8/p1PQ2P1/1r3PKP/4R3 w - -|e1e8 g8g7 d3d4 d6f6 e8g8 g7g8 d4f6 a3a2 f6d8 g8g7 d8a5
1414||g2g1|6k1/5pp1/p3p2p/3p1Q2/2pP4/P1N5/8/r5RK b - -|a1g1 h1g1 e6f5
1415|4|b7d5|8/5k2/1P6/P2bPp2/8/8/5Kp1/8 w - -|a5a6 g2g1r f2g1 f7e6 b6b7
1415|MA|g6g4|r4rk1/ppp2pp1/3p4/5N2/4P1q1/8/PPP5/1K4R1 w - -|f5e7 g8h7 g1h1 g4h5 h1h5
1415|MmA|h6h3|r4rk1/2p2pp1/p2p4/1p1N4/3nP3/1B1P3q/PPP5/1K5R w - -|d5e7 g8h7 h1h3
1415||e4g5|r2qr1k1/ppp2ppp/2n5/3p2n1/3P2b1/1BPQ1N2/P4PPP/R3R1K1 w - -|e1e8 d8e8 f3g5
1416|1|h1g1|8/6pk/5p2/4pP2/7p/5P1P/6P1/6K1 b - -|h7h6 g1f2 h6g5
1416|Ms|h1c1|1kr5/1p1R2Qp/p7/4P3/4qr2/8/PPP3PP/1KR5 b - -|e4c2 c1c2 f4f1 d7d1 f1d1 c2c1 d1c1
1416|M|f1g1|1k6/5p1p/1B2p3/NP1bPp2/5P2/3p4/2n4r/2RK2R1 b - -|d5f3
1416|Pq1|e4f3|8/8/8/p7/P4Pp1/3p1kPp/7P/3K4 w - -|f4f5 f3g2 f5f6 g2h2 f6f7 h2g1 f7f8q h3h2 f8c5
1416|cfD|b6c4|5rk1/6p1/p2b1r1p/q2Pp3/1pn1P1Q1/3N4/P3B1PP/R4RK1 w - -|f1f6 f8f6 g4c8 g8h7 c8c4 a5b6 g1h1
1416|e|g6g5|4r3/5k1p/4b3/4Rpp1/1r6/5B1P/6P1/4R2K w - -|f3h5 f7f6 h5e8
1416|f|b8e8|4r2k/pb5p/5R2/1pp1r1q1/6P1/7P/PP3Q1K/5R2 w - -|f6f8 e8f8 f2f8 g5g8 f8f6 g8g7 f6d8
1416||g2g3|r1b3k1/ppp2ppp/7r/8/4B2q/2NP2P1/PPP2P2/R2QR1K1 b - -|h4h2 g1f1 c8h3 f1e2 h3g4
1416||h5h4|8/p1p3bk/3pr2p/8/2NP1r1R/2P1pP2/PP4P1/2K4R b - -|f4h4 h1h4 e3e2
1417|D1|g6g5|8/p2k4/2p4p/4K1p1/4Pp1P/5P2/P7/8 w - -|h4g5 h6g5 e5f5 c6c5 f5g5 c5c4 g5f4 c4c3 f4e3
1417|P1|a5a4|8/1p6/3K4/2P5/p7/8/P2k4/8 w - -|d6c7 d2c3 c7b7 c3b2 c5c6 a4a3 c6c7 b2a2 c7c8q a2b2 c8h8
1417|m|f4g6|5rk1/1pp3p1/p2p2np/4pq2/4N2Q/P2P1RPP/1PP4K/8 w - -|f3f5 g6h4 f5f8 g8f8 g3h4
1418|D|d8g5|2r1k2r/p2b1p2/1p2p2p/4Qpq1/3n4/3B2N1/PP1K1PPP/R6R w k -|f2f4 d4c6 e5h8
1600|4|d6c5|8/8/5p2/p1k1bP2/P1p1K3/2P5/8/4B3 w - -|e1f2 c5c6 f2d4 e5d4 e4d4 c6d6 d4c4 d6e5 c4b5
1600|ML|c1b1|5k2/pR4p1/2B5/2N5/2n5/4PP2/Pb5r/1K6 b - -|c4a3
1600|Pq1|e3f3|8/6p1/5p2/6P1/7P/p4k2/2K5/8 w - -|g5f6 a3a2 c2b2 g7f6 h4h5 f6f5 h5h6 f5f4 h6h7 f3e3 h7h8q
1600|Pq1|f6f7|8/5K2/4p2p/8/1k6/7P/6P1/8 b - -|e6e5 h3h4 e5e4 g2g4 e4e3 g4g5 h6g5 h4g5 e3e2 g5g6 e2e1q
1600|d|e5d5|4r1k1/5pbp/pq1p2p1/3r4/1P2P3/2Q2B1P/5PP1/2R1R1K1 w - -|e4d5 g7c3 e1e8 g8g7 c1c3
1600|h|g5f7|r3n2k/p1p1BNbp/2p3p1/4r3/N7/8/q1P1QPPP/3R1RK1 b - -|a2f7 e2a6 f7e7
1600|vPr|e7e8|2N1k3/1p4p1/3pP1p1/2p4p/8/PBP3n1/KP1r4/8 w - -|b3a4 e8d8 e6e7 d8c8 e7e8q
1601|7|c1c7|3k4/R1R3pp/8/8/3p4/8/P4P1q/4K3 b - -|h2c7 a7c7 d8c7
1601|Ms|b8b2|4r1k1/p1Q2p1p/8/2pR2p1/8/2P1PqP1/Pr3P2/3R2K1 w - -|d5g5 g8h8 c7e5 e8e5 d1d8 e5e8 d8e8
1601|M|b7d5|8/p2bkp1p/8/2bQ4/6n1/5N2/PP2q1PP/RN2B2K b - -|e2f1 f3g1 f1g1
1601|as|b7b6|5rk1/R2r4/1Q2bp1p/6p1/2q5/6B1/5PPP/5RK1 b - -|c4f1 g1f1 e6c4 f1e1 f8e8 b6e3 e8e3 f2e3 d7a7
1601|d|g2g3|8/4kp2/3n4/R4p1r/3P4/3BP1K1/5P2/8 b - -|f5f4 g3f4 h5a5
1601|fs|h6f8|5bk1/3q3p/b3p1p1/1p1pRr2/1Q1P2NP/P7/B4PP1/6K1 w - -|e5f5 f8b4 g4f6 g8g7 f6d7
1601|g|f3e4|8/5p2/rNn1pk2/p1P3p1/Rr1PK1P1/4P3/5P2/7R b - -|a6b6 c5b6 b4a4
1601|rs|c5d3|1b6/p4p1k/bp4q1/3p4/3N2N1/2Pn1P1P/PP4P1/4Q1K1 w - -|e1h4 h7g7 d4f5 g6f5 h4h6 g7g8 g4f6 f5f6 h6f6
1601|v|c3e2|8/1k3pbp/8/p1r2pp1/8/PK4P1/1PR1NP1P/8 b - -|a5a4 b3a4 c5c2
1602|5|d1e3|8/6P1/5n2/1p1p1p2/3p1P2/1P1PNK2/7k/8 b - -|d4e3 f3e3 h2g3
1602|M7|d2e1|8/8/4r3/8/4rp2/5K2/1Q6/4k3 w - -|b2c1
1602|ME|h5g7|5bkr/5rnp/p3Q1p1/q1pN2B1/2p3P1/8/PP3P1P/3bR1K1 w - -|d5f6
1602|Mr|d2f4|5r1k/1p5r/8/p2pP3/b3pqQP/5p2/P7/2R3RK w - -|g4f4 f8f4 c1c8 a4e8 c8e8 f4f8 e8f8
1602|p|f6h6|2kr2r1/3q1p2/p1ppb2R/1p2p2Q/4P2N/2PPP3/PP4PP/R5K1 b - -|e6g4 h5f5 g4f5
1602|p|f8e8|r3r1k1/pp1b1ppp/2nb1n2/1Bpqp3/8/P1PP1N1P/1PQ2PP1/RNB1R1K1 w - -|b5c4 e5e4 c4d5
1603|Mc|f7e6|r1b2r1R/pp4k1/2p1pn2/3PQ3/1b3p2/2NB1Pp1/PqPK4/8 w - -|h8h7 g7g8 e5g5
1603|M|b3b4|2rr2k1/pp3ppp/8/n7/1K3P2/P2pP3/1P3P1P/R2R1B2 b - -|c8c4 b4b5 d8d5
1603|a|d8f6|rnb5/ppp3kp/3p1q2/8/4PQp1/2NP2P1/PPP5/R5K1 w - -|f4f6 g7f6 c3d5 f6g7 d5c7
1603|d|g5e6|r1bq4/ppp1k1pp/2nbN3/3Q4/5p2/8/PPP1N1PP/R1B1K2R b KQ -|d6b4 c2c3 d8d5
1603|z|a7a8q|QK6/8/5k2/5p2/4bP2/6P1/8/8 b - -|e4a8 b8a8 f6g6 a8b7 g6h5 b7c7 h5g4 c7d6 g4g3 d6e5 g3g4
1604|3|g3h4|8/K1k5/6R1/Pr3pp1/7P/5P1P/8/8 b - -|b5a5 g6a6 a5a6 a7a6 g5h4 a6b5 c7d6 b5c4 d6e5 c4d3 e5f4 d3e2 f4g3
1604|D3|f6f5|1R6/8/6p1/5k2/4r2P/6K1/8/8 w - -|b8f8 f5e6 f8e8 e6d5 e8e4 d5e4 g3g4 e4e5 g4g5 e5e6 g5g6 e6e7 g6g7
1604|M2U|e5f4|r2qkb1r/1pp3pp/p1n4n/5b2/2B1Np2/2NP4/PP3PPP/R2QR1K1 w kq -|e4f6
1604|Mc|g8f8|r1b1rk2/pp1nq1bQ/2pp3B/6Np/2Ppn2P/4P3/PP3PP1/R3K2R w KQ -|h7h8
1604|Ms|f8c8|2r3k1/p4pp1/1q2b2p/3p4/6n1/1P1B1N2/P3RPPP/2Q3K1 w - -|c1c8 e6c8 e2e8
1604|Mv|h5g6|1r3rk1/5p2/p1pp1QPP/5n2/2qP4/2P1P3/P2K1P2/3R3R b - -|b8b2 d2c1 c4c3
1604|af|g3h2|8/4k3/p2ppRp1/4n1P1/p1p1P3/2P1r3/1PQ3PK/8 b - -|e5g4 h2g1 e3e1 f6f1 e1f1 g1f1 g4e3 f1e2 e3c2
1604|h|e4f3|1k1r4/pp3p2/2pb1P1p/8/1P1R4/2P1Pq1p/P3Q1r1/5R1K w - -|e2f3 g2h2 h1g1 d8g8 d4g4 g8g4 f3g4 h2g2 g4g2
1604|kcr7|f8f5|7k/2p3q1/1pPp3p/pP1Ppr2/P5PR/8/5PK1/7R w - -|h4h6 h8g8 h6h8 g8f7 h1h7
1604|v3|d4d5|1r6/8/4kp2/3R1p1p/1PK2P2/6P1/7P/8 b - -|b8b4 c4c5 b4b5 c5b5 e6d5 b5b6 d5e4 b6c5 e4f3
1604|z1|e2e1|8/8/8/Pk6/1P1pp3/5p2/5P2/4K3 b - -|e4e3 f2e3 d4e3
1605|3|f4e3|5r2/8/3k2p1/p2p2P1/P1pP4/2P1K3/1P2R3/8 b - -|f8e8 e3f3 e8e2 f3e2 d6e6 e2d1 e6f5 d1c2 f5g5 b2b3 c4b3
1605|a|a8c8|2r4r/5pk1/bp1p2p1/p3p3/P3P1P1/1qN1QPK1/7R/7R w - -|h2h8 c8h8 h1h8 g7h8 e3h6 h8g8 c3d5 b3d5 e4d5
1605|h|d5f6|r5k1/ppqbrp1p/2pp1np1/8/2NNBn2/P6P/1PP2QP1/R3R1K1 w - -|f2f4 f6e4 e1e4 e7e4 f4e4 d6d5 e4e5 c7e5 c4e5
1605|p|c4c5|2r1k2r/Qbp5/1pqppn1p/2P2pp1/3P4/P3PP1P/1P2B1PB/R4RK1 b k -|c8a8 e2b5 a8a7 b5c6 b7c6
1606|3|c4d4|2k5/1p6/8/7P/p2r4/6R1/6P1/7K w - -|h5h6 d4h4 g3h3 h4h6 h3h6
1606|MsB|d5e6|2rqk2r/3n1pp1/p2Bbn1p/1p6/3P4/3B4/PP2QPPP/R3R1K1 w k -|e2e6 f7e6 d3g6
1606|c|c5a7|1rr4k/B5pp/4Q3/3p1p2/2p2P2/P6P/1qPK2P1/3R3R b - -|c4c3 d2d3 b2b5 d3e3 c8e8
1606|d|d8c8|2q4r/6bk/p2r1ppn/3Np2p/1PB1P1bP/P4NB1/5PP1/3Q1RK1 w - -|d5f6 g7f6 d1d6
1606|m|h3f1|r4k1r/ppp2pp1/1Bp5/4P1P1/4Nn1p/1P3N2/P1P2P1K/3R1b2 w - -|b6c5 f8g8 d1f1
1607|1|g3g4|8/8/8/7p/6PP/5k1K/8/8 b - -|h5g4 h3h2 f3f2 h4h5 g4g3
1607|3|c8c7|8/2r2pkp/2Pp2p1/p7/2R5/2P3P1/1P5P/6K1 w - -|b2b4 d6d5 c4c5
1607|5|d8e6|8/4k1p1/2p1n1p1/2N1P2p/1P2K2P/6P1/8/8 w - -|c5e6 e7e6 e4d4 g6g5 h4g5
1607|Mks|h7g7|1k1r4/1b2R1Q1/5r2/8/3q4/6P1/P4P1P/5RK1 b - -|d4f2 f1f2 d8d1 e7e1 d1e1 f2f1 e1f1
1607|ef|c3b2|3R4/7k/p6p/2P3p1/P7/1p1Kp2P/1B3rP1/8 b - -|f2d2 d3e3 d2d8
1607|s4|f5g4|8/5b2/7k/3p4/p1p2KBP/PpP5/1P6/8 b - -|d5d4 c3d4 c4c3 b2c3 b3b2 g4f5 f7g6 f5g6 h6g6
1607|s|c7d6|2r3k1/pp3p2/3qpPp1/7Q/8/7K/PP3P2/6R1 w - -|g1g6 f7g6 h5g6 g8f8 g6g7 f8e8 f6f7
1608|1|f3f4|8/8/5p2/6p1/5PP1/4K3/6k1/8 b - -|g2g3 f4g5 f6g5 e3e2 g3g4
1608|6|d4d3|8/Q6p/5kp1/8/P7/3p2P1/4q2P/6K1 w - -|a7f2 f6e5 f2e2 d3e2 g1f2 e2e1r f2e1
1608|M|g1f2|4r1k1/p1pb1ppp/2p5/3p2Q1/3P4/2NB1Pn1/PPP2KP1/R1B4q b - -|h1e1
1608|M|h1g1|5rk1/B1pN1p1p/2p3p1/4P3/PP2Pn2/2R2b2/5r1P/1R4K1 b - -|f4h3
1608|M|h4g5|8/1N2p1k1/4Q1p1/2P2pK1/6p1/8/PP4Pq/8 b - -|h2h6
1608|cs|c6e5|r4r1k/ppp2p1p/5qp1/3Bn1Rn/4P3/P1P1BP1P/3Q1P2/R3K3 w Q -|g5e5 f6e5 e3d4
1608|c|e3g4|3r4/1R1bp1k1/3p2p1/3P3P/3P1Qn1/r7/2P5/6K1 w - -|b7d7 a3a1 g1g2 d8d7 f4g4 d7c7 g4g6
1608|p|f4g3|r4k1r/pb3pbp/2qPpNp1/2p3B1/3p4/3P2QP/PPP2PP1/R3R1K1 b - -|h7h6 g5h4 g6g5 h4g5 h6g5
1608|r3|d8e8|4k3/5R2/3PKp1p/7P/5p2/8/3r4/8 w - -|d6d7 e8d8 f7f8 d8c7 f8c8
1609|D6|g3g4|8/5k2/5p1P/8/1p1q2QK/1P6/5P2/8 b - -|d4f2 g4g3 f2g3 h4g3 f7g6 g3f4 g6h6 f4f5 h6g7
1609|M2P|d7e5|1r3r1k/1b5P/p2ppbQR/4np2/Npq1P3/1N3P2/PPP5/2K3R1 w - -|g6g8 f8g8 h7g8q
1609|M|g8g7|r3r2q/1pp2pk1/p2pn1nN/8/4P1N1/PP1PQ2P/6P1/5RK1 w - -|f1f7
1609|m|a4h4|8/3B4/1p1p2k1/p1p3p1/7R/P1r5/1P3K2/8 b - -|c3c2 f2g3 g5h4
1609|p|d6d7|r1br2k1/pp1qppbp/1nn3p1/1Np5/P1P5/3P1N2/1P2BPPP/R1BQ1RK1 w - -|a4a5 b6c4 d3c4
1609|zq1|a4b5|8/8/1p4p1/1P3kp1/3Pp3/4K1P1/7P/8 b - -|g5g4 d4d5 f5e5 d5d6 e5d6 e3e4 d6c5
1610|D1|a5b6|8/8/1kp5/1p1p2p1/3Pp1Pp/PPK1P2P/8/8 w - -|c3b4 c6c5 d4c5 b6c6 a3a4 b5a4 b3a4 d5d4 e3d4 e4e3 b4c3
1610|Ms|e7e5|rn3rk1/5ppp/1pp5/p3q3/4P3/1QN5/PP4PP/2KR1R2 w - -|b3f7 f8f7 d1d8 e5e8 d8e8 f7f8 f1f8
1610|Ph|e7e5|8/8/1P1K4/4r3/5p2/P7/4k3/8 w - -|d6e5 f4f3 b6b7 f3f2 b7b8q f2f1q b8b5 e2f2 b5f1
1610|cf|h2h3|3r3r/5pkp/6p1/8/8/2b4P/2P1QPP1/3R2K1 b - -|h8e8 e2f1 d8d1 f1d1 e8e1 d1e1 c3e1
1610|e6|e3d4|8/Q5p1/2k5/3p4/1P1K3p/5P2/P5PP/2q5 b - -|c1g1 d4d3 g1a7
1610|kaDs|d7b6|r2q1rk1/pp3ppp/1np1pb2/8/3P1B2/2PBRQ2/PP3PPP/R5K1 w - -|d3h7 g8h7 f3h5 h7g8 e3h3
1610|s5|e3e2|8/8/8/p1P5/3n1kp1/2N5/PP2p1K1/8 w - -|c3e2 d4e2 c5c6 e2d4 c6c7
1610|vs|c5d3|2rq2k1/p4p1p/b4bpB/8/5Q2/3n1N1P/P4PP1/4R1K1 w - -|e1e8 d8e8 f4f6 c8c1 g1h2 e8b8 g2g3 b8f8 h6f8
1611|M|f1e1|5k2/P4p2/4p3/1B4Q1/8/5qP1/3R3r/4K3 b - -|h2h1 b5f1 h1f1
1611|M|f4e5|r6r/p7/3Npp1p/3pk3/q5Q1/5P2/5P1P/6K1 w - -|d6f7
1611|c|b3c3|7k/1p4p1/1p3q1p/8/2Q5/2r3NP/2b3PK/4R3 w - -|e1e8 h8h7 c4g8 h7g6 e8e6 f6e6 g8e6
1611|ev|f2e2|8/Q3bk1p/5p2/5r1P/6r1/2p5/P1P1K3/4R3 b - -|g4e4 e2d3 e4e1
1611|mP|d3d4|6k1/p5p1/1q2p2p/4P3/3Q4/1Pp4P/P5P1/3R2K1 b - -|c3c2 g1h2 b6d4 d1d4 c2c1q
1611|vs|g5f3|3r1r1k/pq5p/1p3p2/2p2P2/P4P1Q/5n2/1P4RP/6RK w - -|g2g8 f8g8 h4f6 b7g7 g1g7 g8g7 f6d8 g7g8 d8f6
1611|v|e8e5|5qk1/1b4p1/p2b3p/1p1pr2R/8/2PB4/PP1B2PP/5QK1 w - -|d3h7 g8h7 f1f8 d6f8 h5e5
1611|z1|d4c5|2k5/6p1/1P6/pPK2p1p/5P1P/5P2/8/8 b - -|c8b7 c5d4 b7b6
1611|zD3|e3e1|8/8/4k3/8/2R1pK2/6P1/8/4r3 w - -|c4e4 e1e4 f4e4 e6f7 e4f5 f7g7 f5g5
1612|1|c5c6|8/4k1p1/2Pp4/p2P4/1p1P4/1P5P/6P1/5K2 b - -|a5a4 c6c7 e7d7 c7c8r d7c8 b3a4 b4b3 f1e2 b3b2
1612|D5|d2e2|8/5p2/7p/1p1k4/5p2/1N2p2P/4K1P1/8 b - -|d5c4 b3c1 b5b4
1612|MP7|c2c1q|3k4/5K2/2R1P3/8/1p6/8/1r6/2q5 w - -|e6e7 d8d7 e7e8q
1612|Mfrs|g2f1|4r1k1/2p2pp1/p1p4r/8/2QPPqP1/P4P2/1PR2R2/5K2 b - -|h6h1 f1e2 e8e4 f3e4 f4e4 e2d2 e4e1 d2d3 h1h3 f2f3 h3f3
1612|Mxs|f2f3|5Q2/pp4pk/4q2p/6r1/8/2B1rR1P/PP6/R6K b - -|e6h3 f3h3 e3h3
1612|M|b7c6|4r2k/R4p1p/2B2PpR/6P1/5b1P/8/1PP1r3/7K b - -|e2h2 h1g1 e8e1
1612|fr|g2f1|6r1/pp2pk2/2p4r/2p2p2/3b1P2/1P1P1Q1P/P1PB4/3R1K2 b - -|g8g1 f1e2 h6e6 d2e3 e6e3 f3e3 d4e3 d1g1 e3g1
1612|s|d1e3|r5r1/p6k/1p1p1p1p/3Pb1p1/PQp1P2q/4NR1P/1PB3K1/7R b - -|g5g4 h3g4 g8g4 e3g4 h4g4 g2f2 e5d4 f2e2 g4g2
1612|xP|g3d3|Q2b2k1/3q1pp1/p5p1/1p2p3/2p5/2PR3R/PP3PPK/8 b - -|c4d3 a8e4 d3d2 h3d3 d2d1q d3d1 d7d1
1612|x|e3f4|6k1/6p1/p3p2p/1p2P3/3P1Q2/P4R1P/1P4PK/2q2r2 b - -|c1f4 f3f4 f1f4
1613|M|a5c5|8/1p4Bk/2b4p/2R3nN/8/8/P4rPP/4R2K b - -|c6g2 h1g1 g5h3
1613|P3|g8f8|5k2/6p1/R2P4/4p2p/2p5/2P2P2/p3K3/r7 w - -|a6a8 f8f7 d6d7 a1g1 d7d8q
1613|Pq1|c5b5|8/8/7p/1K3kp1/1P3p2/2P5/6PP/8 b - -|g5g4 b5c6 f4f3 g2f3 g4f3 b4b5 f3f2 b5b6 f2f1q
1613|aP3|h3h4|6k1/6P1/6R1/5p2/4p2P/p7/5PPK/r7 b - -|a3a2 h4h5 a1h1 h2h1 a2a1q
1613|eaq|f5h7|r5k1/1pp2ppq/3rp2Q/p7/P2P4/2P3R1/1P3PK1/5R2 w - -|h6h7 g8h7 f1h1 h7g8 g3h3 g8f8 h3h8 f8e7 h8a8
1613|k|c1c2|r3r1k1/p4p2/5p1p/3Pn3/P1P2P2/6PB/2Rp3P/5RK1 b - -|e5f3 g1f2 e8e1 c2d2 e1f1 h3f1 f3d2
1613|q6|e4d4|8/7p/6p1/p2Qp3/P1Pq2P1/7k/8/5K2 w - -|d5d4 e5d4 c4c5 h3g4 c5c6
1613|zP1|d5e6|8/8/1p2k3/p3p1P1/P4p2/3K1P2/8/8 w - -|d3e4 b6b5 a4b5 a5a4 b5b6 a4a3 b6b7 a3a2 b7b8q
1614|M2f|h8g7|r4r2/3p1pkp/p1q1p3/4P1B1/2pR3P/8/PPP5/2K3R1 w - -|g5f6 g7h6 f6g7 h6h5 g1g5
1614|M5|c2d4|8/6p1/8/6p1/2Nn4/3p1kPP/5P2/5K2 w - -|c4d2
1614|MW|f1e2|5r1k/4Rbpn/p1p2p2/8/3P3P/2N4q/PPPQKP2/4R3 b - -|f7h5 f2f3 h3f3
1614|Mdfs|g5h6|r2qnrk1/pp1n2p1/2p3Pb/3p4/3P4/2N4Q/PPP2P2/1K4RR w - -|h3e6 g8h8 h1h6 g7h6 g6g7 e8g7 e6h6 h8g8 h6g7
1614|MsB|e1c1|1k1r2r1/ppp2Q1p/2qb4/8/3Pb3/2P1P3/PP1N2PP/2KR1B1R b - -|c6c3 b2c3 d6a3
1614|Mxs|a1g1|6k1/p3p1b1/7p/B7/3PQ1n1/2P3Pq/PP3rRP/6RK b - -|h3h2 g2h2 f2h2
1614|e|a6d6|8/5pkp/3Qb1p1/1B4K1/PP6/r4P2/2r3PP/8 b - -|c2g2 g5f4 g6g5 f4e5 a3e3 e5d4 g2d2 d4e3 d2d6
1614|fr|c5c4|4rk1r/p2q4/1p3Ppp/8/2ppN3/3Q4/PP4PP/5RK1 w - -|d3a3 f8f7 e4d6 f7e6 d6e8
1614|i|h3h2|8/p5b1/r5kp/6p1/1PPpR1P1/3K1P2/P6R/8 b - -|a6a3 d3c2 a3a2
1614||g7g6|r1b1r1k1/4qp1n/2p3pp/p2pPB1Q/8/2N5/PPP3PP/4RRK1 w - -|f5g6 f7g6 h5g6 g8h8 f1f7 e7f7 g6f7
1615|D6|g4g3|8/8/1Q3p2/p7/P1P5/1P3qp1/4k3/6K1 w - -|b6e6 e2d2 e6d5 f3d3 d5d3 d2d3 c4c5
1615|Mkfs|h8d8|bk1r4/p1p2pp1/Bp5p/4N3/8/2q5/P1P1QPPP/1K6 w - -|e5d7 d8d7 e2e8 d7d8 e8d8
1615|Ms|d7c7|3r1rk1/R1Q3pp/5q2/p7/4p3/8/P4PPP/5RK1 b - -|f6f2 f1f2 d8d1 f2f1 d1f1
1615|P|e3d5|8/pB6/1p6/3N2k1/3P1n2/2P2n1p/PP3K2/8 b - -|h3h2 d5f4 h2h1q
1615|g|a8c6|7r/2p1qpk1/1pQ1pN1p/3p2p1/4n3/6B1/PP2PPPP/R3KB1R b KQ -|e7b4 c6c3 e4c3 a2a3 b4b2
1615|ir|e6f6|r7/pp4k1/2p2Q2/2Pp2p1/1P1q3r/3B4/P4R2/5RK1 b - -|d4f6 f2f6 h4g4 g1f2 g7f6
1615|zD1|g4h3|8/8/8/8/4k3/6Pp/6K1/8 w - -|g2h3 e4f5 h3h4 f5g6 h4g4
1616|D1|g5g4|8/8/5k2/8/3PK1pp/7P/8/8 w - -|h3g4 h4h3 e4f3 h3h2 f3g2 h2h1r g2h1 f6g5 d4d5
1616|Mas|d3c4|r5rk/2p2p1p/bp1p1PpQ/4n1B1/2q1P3/p3R3/P5PP/5RK1 w - -|h6h7 h8h7 e3h3
1616|MvU|c7c8q|2Q3R1/4Np1k/p5pp/3p4/5p1P/1P6/1P2nPPK/2q5 b - -|c1g1 h2h3 g1h1 h3g4 h1g2
1616|MxC|g3b8|1Q6/4kp2/b6p/p1p2B2/8/2P1P3/P2q1PPP/1r1RR1K1 b - -|d2e1 d1e1 b1e1
1616|M|f8e8|r2kr3/pp1nN3/3BQn2/3p4/8/8/q4PPP/2R3K1 w - -|d6c7
1616|Pq6|d5b5|8/5p2/q7/1Q6/2K5/7P/1PP4k/8 b - -|a6b5 c4b5 f7f5 b5b6 f5f4 c2c4 f4f3 c4c5 f3f2 c5c6 f2f1q
1616|P|c2b1|8/8/4p2P/1r2Pk2/5B2/b3P3/1p3P2/1K4R1 b - -|b5c5 b1a2 c5c1 a2a3 b2b1q g1c1 b1c1
1616|c|a6a5|5rk1/1q3rp1/8/R7/2Qp4/5RP1/PP4P1/2K5 b - -|f8c8 a5c5 c8c5 c4c5 f7c7 c5c7 b7c7
1616|f|e6c5|2k4r/pb1r2p1/8/2NPb2q/Q1P1pB2/P5Pp/7P/R4RK1 b - -|e5d4 g1h1 d4c5
1616|h|f2d4|r5k1/1b3ppp/1pppr3/p1n5/P1PQP3/1P3P2/1qB3PP/1N1R1RK1 b - -|b2c2 f1f2 c2b3 f2b2 b3a4 b1c3 a4a3
1616|m|f5e4|r2q1rk1/1b2b2p/p3p1p1/3nB3/4p3/6PQ/PP3PBP/3R1RK1 w - -|h3e6 f8f7 g2e4
1616|m|f6e4|r1bq1rk1/ppp1bppp/2np4/4p1B1/2B1n3/2PP1N2/PP3PPP/RN1Q1RK1 w - -|g5e7 c6e7 d3e4
1616|p|b6c6|r2b4/7p/2Rpk1p1/4p3/P1P2pP1/1P3P1P/8/R5K1 b - -|e6d7 c6d6 d7d6
1616|q1|c2b2|8/1p6/p3p1p1/6p1/3P2K1/P1P5/1k6/8 w - -|c3c4 b2a3 d4d5
1616|v6|c3e3|8/1Q5p/2p1k1p1/3p1p2/1P6/P3qPP1/6KP/8 w - -|b7c6 e6f7 c6d5
1616||c6d4|r1bqk2r/pp2nppp/1b2p3/3pP3/3n4/B2B1N2/P1P2PPP/RN1QK2R w KQkq -|f3d4 b6d4 d3b5 c8d7 b5d7 d8d7 d1d4
1617|6|e1f2|8/8/p6p/1p1q2p1/2P2p2/4k2P/PQ3qPK/8 w - -|b2f2 e3f2 c4d5 h6h5 d5d6 f4f3 g2f3
1617|Mr3|d6d5|7k/1R6/8/3p3K/6P1/1p1r4/8/8 w - -|h5g6 d3f3 b7b8 f3f8 b8f8
1617|MsO|h7h8|1rb2N1k/pp4p1/3p3p/4p2n/2B3R1/3P1r2/PPPQ1P1q/2KR4 w - -|d2h6 g7h6 g4g8
1617|Pr|d6e4|8/2pk4/8/R3P3/P3N3/2P2P2/4r2p/4n2K b - -|e1f3 e4g3 e2e1 h1g2 e1g1 g2f3 g1g3 f3g3 h2h1q
1617|x4|d1f3|8/8/2bk1P2/P3p3/8/4KBp1/1P6/8 b - -|g3g2 f3g2 c6g2
1618|M7|g4b4|7k/6p1/8/1PQ2Kp1/1r6/1r6/5P2/8 w - -|f5g6 b4f4 c5c8 f4f8 c8f8
1618|Mkcs|d6b5|r1b2rk1/ppp1Qppp/1q6/1n6/3p4/1B6/PPP2PPP/R3R1K1 w - -|e7f7 f8f7 e1e8
1618|MsW|e7e6|3r4/1q3p2/2p1kNpQ/1p1p3p/3P4/6P1/1PP2P1P/6K1 w - -|h6e3 e6f6 e3e5
1618|M|c8b8|1k3r2/pp2Q2p/1b2R1r1/8/3P4/2P3P1/P4q1P/4R2K w - -|e7d6 b8c8 e6e8 f8e8 e1e8 b6d8 d6d8
1618|M|d7d8q|3Q4/2R2ppk/6r1/p3PQ2/6PP/5PK1/1r1q4/5R2 b - -|d2h2
1618|Pq3|b5c4|7k/6p1/7p/2R3r1/1Pp5/8/1K6/8 w - -|c5g5 h6g5 b4b5 g5g4 b5b6 g4g3 b6b7 g3g2 b7b8q
1618|d|b3d5|r2q1rk1/3bbppp/p4n2/np1B2B1/3P4/2N2N2/PP3PPP/R2QR1K1 b - -|f6d5 c3d5 e7g5 f3g5 d8g5 d5e7 g8h8
1618|v|e8h5|8/R5pk/1P2p2p/3pqp1Q/7P/5BP1/3n1P2/6K1 b - -|e5e1 g1g2 e1f1 g2h2 f1f2 f3g2 d2f1 h2h1 f1g3
1619|D1|g6h5|8/8/8/5p1K/5k1p/8/6PP/8 b - -|h4h3 g2g3 f4f3 h5g5 f3g2 g5f5 g2h2
1619|Mas|e5f3|r4r1k/1p3ppp/p1b5/2pN4/5N2/4PnP1/PPP2P2/2KR3R w - -|h1h7 h8h7 d1h1 f3h2 h1h2 h7g8 d5e7
1619|MdC|c3e4|3rk2r/1R1b1ppp/p7/b1B5/4np2/P7/2P3PP/4R2K w k -|e1e4 d7e6 b7e7 e8f8 e7e6 f8g8 e6e8 d8e8 e4e8
1619|ac|d4e5|5b2/6pk/4q2p/3RQp2/p7/7P/5PPK/8 b - -|e6e5 d5e5 f8d6 f2f4 d6e5
1619|fr|c6e5|r2q3r/1pp1k1b1/p3b2p/4n1pQ/2PpN3/8/PPP3PP/R1B2RK1 w - -|c1g5 h6g5 h5g5 e7d7 g5g7 d7c8 g7e5
1619|gD|e8e6|3r2k1/p4pp1/1p2r1np/3q4/4R1Q1/1P6/PB4PP/4R1K1 w - -|e4e6 f7e6 g4g6 d5c5 g1h1
1619|hD5|e6g5|8/5k2/7p/4K1N1/6P1/8/5n2/8 b - -|h6g5 e5f5 f2h3
1619|q3|a1c1|r7/p4kpp/2p2p2/2P1pP2/1P6/PRpr4/5PPP/2R3K1 b - -|a8d8 g1f1 d3d1 c1d1 d8d1 f1e2 c3c2
1619||c8e8|r3q1k1/p4p2/2p2Qp1/2Rp1PRp/8/1P2r3/P5P1/6K1 w - -|f5g6 e3e1 g1h2 e1h1 h2h1 e8e1 h1h2
1619||g1g2|3r2k1/1p3pp1/p4qp1/3r4/2RP4/P4PP1/1P1Q2KP/3R4 b - -|b7b5 c4c1 d5d4 d2e2 d4d1 c1d1 d8d1 e2d1 f6b2
1620|M6|f4g5|8/6k1/8/6Kp/1pQ3pP/1P3qP1/8/8 b - -|f3f6 g5h5 f6g6
1620|kes|h6f7|7r/1q3nk1/4bp2/1p2p1pQ/p3P3/P7/1PP4R/2K4R w - -|h5h8 f7h8 h2h7 g7f8 h7b7
1620||f5f1|8/8/8/8/7P/3kp1B1/6P1/3q1RK1 b - -|e3e2 f1e1 d3d2 g1h2 d1e1 g3e1 d2e1
1621|MP|b3a4|4k1r1/4p1q1/2b5/2pp4/Pp6/3PPQ2/P1PN1P1p/1RB2R1K b - -|g7g1 f1g1 h2g1q
1621|Mfs|c8d7|7r/r2q1p1k/1p3Pp1/p2PPR1p/2pb4/7Q/PP4BP/7K w - -|f5h5 g6h5 h3h5 h7g8 h5g5 g8f8 g5g7 f8e8 g7h8
1621|Pr|g4g7|5r2/1kb3RQ/p1p5/P1p2r2/3p4/1P1P4/2P4p/4R2K b - -|f5f1 e1f1 f8f1 h1g2 f1g1 g2f2 g1g7 h7g7 h2h1q
1621|g|e6c4|r2r1bk1/ppq2ppp/1np2n2/4pNP1/2b1P3/2N1B2P/PPP1QPB1/R4RK1 w - -|e3b6 c7b6 e2c4
1621|h|e1e6|6k1/p3rpp1/4R1qp/3p4/2nB4/2P2P2/P4QPP/1R4K1 b - -|g6b1 f2f1 b1f1
1621|p|e6e5|2k4r/1p3p2/p4p2/2p1pP2/3pP1Bp/3P2qP/PPP5/R4R1K w - -|f1f3 g3f3 g4f3
1621|p|e7c6|2r1k1r1/pp1b1p2/2n1p3/3pP3/3N1P2/2P5/nPQ1N1PP/q1B1KB1R w K -|d4b3 a2c1 b3a1
1621|v|g1f1|6k1/1p1q1p1p/p3p1p1/2P1P3/1P6/6QP/1P3PP1/3rRK2 b - -|d7b5 f1g1 d1e1
1622|3|h3g3|5r2/pp6/8/4P2k/3P3r/1P3pR1/P3pK1P/6R1 b - -|h4h2 f2e3 f3f2 g3g5 h5h6 g5g6 h6h7 g6g7 h7h8 g7g8 f8g8
1622|6|e5f4|8/p6p/1pQP2p1/6k1/P3pq2/7K/5PP1/8 w - -|c6d5 f4f5 d5f5 g6f5 d6d7
1622|M2s|g1h2|7k/2q1np1p/B1p5/2P2p2/3P4/P3P1rb/3N1P1K/R2QR3 b - -|g3g2 h2h3 c7h2
1622|ML|g8g7|rr6/4b1k1/1qp1pn1N/3n3P/3P4/pp1Q1N2/2PB1P2/1K1RR3 w - -|d3g6 g7h8 h6f7
1622|Mas|f4f1|5rk1/1p2q1p1/p3p1P1/2Ppn3/8/1Q6/PPP5/2K1Nr1R w - -|h1h8 g8h8 b3h3 e7h4 h3h4 h8g8 h4h7
1622|MfC|b2e2|rn2k2r/p4ppp/b1p1p3/6B1/2pPQ3/4PN2/4qPPP/1R4K1 w kq -|b1b8 a8b8 e4c6 e8f8 c6d6 f8g8 d6b8 a6c8 b8c8
1622|M|d4f5|r6k/ppp4p/1q4pQ/3pnN2/4p1b1/2NPB3/PPP2rPP/2K1R2R b - -|e5d3 c2d3 b6b2
1622|M|e6h6|N1k2b1r/pp2p1pp/2n4q/5p2/4BQ2/P4P2/1PP4P/2KR4 w - -|e4f5 e7e6 f5e6 h6e6 f4c7
1622|dD|h3h5|3r4/5pkb/4p2p/6pq/8/2RPN1P1/1Q2KP2/8 w - -|g3g4 h5g6 c3c8 g6f6 b2f6 g7f6 c8d8
1622|gD|g3g4|8/8/1b2k3/1p4pp/p1p1K1P1/P1P1N3/1P5P/8 b - -|b6e3 e4e3 h5g4 e3e4 e6f6
1622|h|d5c6|7k/p2q3p/1pQP2p1/4bp2/P3N3/1P4P1/5P1P/3R2K1 b - -|d7c6 d6d7 e5c7 d7d8q c7d8 d1d8 h8g7
1623|2|e8e7|rn5r/p2bkppp/1q1Np3/1B6/3b4/Q7/PPP2PPP/R3K2R w KQ -|d6c8 e7d8 c8b6
1623|6|d7d4|6k1/5pp1/1p2p1p1/pPp1P3/2Pq1P2/4Q2P/6P1/6K1 w - -|e3d4 c5d4 c4c5
1623|D5|d7f6|8/7p/p1P2n2/1p2kPK1/1P5P/P7/8/8 w - -|c6c7 f6e4 g5h6 e4d6 h6h7
1623|MO|g8g7|1rb1R2r/1pNp2k1/p1nP1R1b/2P4B/8/4n3/PP5P/1K6 w - -|f6f7
1623|M|e4e5|3r4/6p1/3B1bk1/3RP3/3P2p1/r7/2R2PPK/8 b - -|d8h8 h2g1 a3a1 c2c1 a1c1
1623|M|g1g2|7r/5pk1/5p1p/p3pPpQ/8/1BP4R/1P1r1qRP/7K b - -|f2g2
1623|P1|a6a5|8/7k/1pp4P/p5K1/1PP5/8/8/8 w - -|c4c5 a5a4 c5b6 a4a3 b6b7 a3a2 b7b8q
1623|h3|g3g2|8/8/8/5r1R/8/8/6p1/4K1k1 w - -|h5f5 g1h2 f5h5 h2g3 h5g5
1623|i|c2c1|3R1rk1/5ppp/p1Q5/2p5/4P3/1pP2P2/qP4PP/2KR4 b - -|a2a1 c1d2 f8d8 d2e3 a1d1
1623|p|e8e7|r1b2k2/P2nrpp1/1p1q3p/8/2BPp3/1Q2P3/5PPP/RR4K1 w - -|c4d5 a8a7 a1a7
1624|M2sE|g1h1|2Q2b1k/qp4pp/n2p4/5p2/5Bn1/1P3N2/1PP3PP/4R2K b - -|g4f2 h1g1 f2h3 g1h1 a7g1 f3g1 h3f2
1624|Ms|f7g7|r2k4/p1p3Qp/2p5/4r3/4n1b1/6P1/PPPb3P/RK5R b - -|e4c3 b2c3 e5b5
1624|M|a8d8|3r3k/p3Np1p/1p1B2p1/8/3R4/7P/2q2PP1/6K1 w - -|d6e5 f7f6 e5f6
1624|Pq1|b2b4|8/8/7p/5p1P/1PK3k1/8/8/8 b - -|f5f4 b4b5 f4f3 c4d3 g4g3 b5b6 f3f2 d3e2 g3g2 b6b7 f2f1q
1624|f|e6d6|r1b2b1r/pp4pp/n1pk1q2/3np3/6Q1/PBN5/1PPP1PPP/R1B2RK1 w - -|c3e4 d6c7 e4f6 c8g4 f6g4
1624|h|c6d4|r2qr1k1/1p1b1pp1/3b3p/pB1p4/3n4/P3BN2/1PQ2PPP/2R2RK1 w - -|f3d4 d7b5 d4b5
1624|m|f6c6|5rk1/p1q1r2p/1pQ3p1/2p3N1/P1P4R/3P2PP/2P2PB1/6K1 b - -|e7e1 g1h2 c7c6 g2c6 f8f2 c6g2 e1e2 h4f4 f2g2
1624|p|d2e3|8/8/pRpk2p1/1b1p1p1p/1P1P1P1P/3PK3/8/8 b - -|d6c7 b6b5 c6b5
1625|M2|a1d1|6k1/p3p2p/1p4p1/3q4/2r5/1Q2Br2/PP5P/3RR1K1 b - -|c4g4 g1h1 f3f1
1625|M|c5f5|r1b2rn1/1p4pk/p5Rp/5q2/4p1Q1/1BP5/P5PP/R6K w - -|g6g7 h7h8 g7g8 f8g8 g4g8
1625|M|h3h4|Q4B2/6pk/5p2/4p3/6PK/4p1P1/8/5q2 b - -|g7g5 h4h5 f1h3
1625|c|a2a4|2r4k/4b1p1/p1np2Pp/1p1R1P2/P3P3/1PR5/1KP4P/8 b - -|e7f6 e4e5 f6e5 d5e5 d6e5 a4b5 a6b5
1625|fP|a5a4|3r4/k7/1p6/4N1P1/p7/5P2/5K2/8 w - -|e5c6 a7a8 c6d8 a4a3 g5g6 a3a2 g6g7 a2a1q g7g8q
1625|v|g4h4|r7/pp2kp2/2p2n1p/7q/5P1r/2N1P3/PP1Q2P1/3RR1K1 w - -|d2d6 e7e8 d6f6 h4h1 g1f2 h5h4 f6h4
1626|6|g1f1|3q4/pp5p/2p1k1p1/2P2p2/PP2p3/4P2P/4QPP1/5K2 b - -|d8d3 e2d3 e4d3 f1e1 e6d5 e1d2 d5c4
1626|D|d5d4|8/6p1/p3k1p1/1p5p/3r1P2/P2KP1P1/7P/8 w - -|d3d4 e6d6 e3e4
1626|MasA|a4a2|r4r1k/3nNppp/p2p4/1pp1pP2/4P3/2PPKP2/qP3R2/7R w - -|h1h7 h8h7 f2h2
1626|M|g7f6|2q1r1rk/p2b4/1p3p1p/2bp3P/P4Q2/3B4/1PP2PP1/R4K1R w - -|f4h6
1626|cr|e2h2|r5k1/8/2Rp4/p2P2q1/1pRQ2p1/1P3pP1/P6r/5K2 w - -|c6c8 a8c8 c4c8 g8f7 d4a7 g5e7 c8c7 h2h1 f1f2
1626|d|d7e5|1k2r3/p1R2ppp/1p1r4/4n3/8/P1R2B2/5KPP/8 w - -|c7b7 b8a8 b7e7 e5f3 e7e8
1626|f|e5c4|r1bqkb1r/ppp2ppp/1n1p4/3P4/2n2B2/2N5/PP3PPP/R2QKBNR w KQkq -|f1c4 b6c4 d1a4 c8d7 a4c4
1626|g|f6d5|rn3rk1/1pp1bpp1/pq2p2p/3nN3/7B/2NR3P/PPP1QPP1/5RK1 w - -|c3d5 e6d5 h4e7
1626|kvrs|c5d6|r3k1nr/ppp3pp/2bbP3/8/2B2R2/3p3q/PPP3PP/RNB2Q1K w kq -|f4f8 d6f8 f1f7 e8d8 f7f8
1626|q1|f2f4|8/1pk5/8/p7/5P2/P5P1/7P/6K1 b - -|b7b5 g1f2 b5b4 a3b4 a5a4 f2e3 a4a3 e3d4 a3a2
1626|q1|g5g6|8/8/4k1K1/1pP2p2/1P5P/8/8/8 b - -|f5f4 c5c6 f4f3 c6c7 e6d7 c7c8q d7c8 h4h5 f3f2
1626|vh|f8f7|rnb3k1/pp3rpp/2p5/4p1q1/8/2PP3Q/P1P2PPP/R4RK1 w - -|h3c8 f7f8 c8b7 b8d7 b7d7
1627|3|g4g5|r7/8/5pk1/4p1Pp/4P2P/4K3/6R1/8 b - -|a8a3 e3f2 a3a2 f2g3 a2g2 g3g2 f6g5
1627|M6|h6g6|8/pp2q1pp/6k1/2p5/3p1PP1/2P4Q/PP5P/6K1 w - -|h3h5 g6f6 h5f5
1627|MU|c2d2|4r1k1/2b3p1/6P1/p4Q2/1p1P2P1/1P1K1P2/3R1B2/3q4 b - -|d1b3
1627|P|g7g8q|6Q1/2k5/7P/5K2/1R3P2/8/pp5r/8 b - -|b2b1q b4b1 a2b1q
1627|aPr7|g2g4|3r3k/5Qp1/p1pr3p/1p6/1P4P1/P3p2P/8/5R1K b - -|e3e2 f1g1 d6d1 f7e7 d1g1 h1g1 d8d1 g1f2 e2e1q e7e1 d1e1
1628|M2|b3c2|2r5/1k1r4/2p1q2p/p2nBppQ/Pp1P4/4P2P/KPB5/3RR3 b - -|d5c3 a2a1 e6a2
1628|M7|g3h4|8/pp3pk1/8/5P2/3R2pK/P1P2q2/1P1R4/8 b - -|f3h3 h4g5 f7f6 g5f4 h3f3
1628|MsA|g5g4|r4r2/1p2Nppk/p2p4/2n1nP2/2P2Rp1/2R5/P5PP/1B4K1 w - -|c3h3 g4h3 f4h4
1628|i|d1b1|N2k3r/1p2pp2/p2pbn1p/4b1p1/4P3/1N1Q3P/1qPKBPP1/1R5R b - -|e5f4 d2e1 b2b1
1628|m|f4e3|6k1/1pp3p1/1p5p/5r2/4p3/4q3/1PP2PPP/5QK1 w - -|f1c4 g8f8 f2e3
1628|p|c2c3|r3k2r/pp1nqppp/2p1pnb1/3p4/2PP4/bPQ1PN1P/PB1NBPP1/2R1K2R b Kkq -|a3b4 c3b4 e7b4
1628||h1h2|1r3r2/6k1/p2p2p1/3Np2p/2p1P2q/2Q4P/PP5K/R4R2 b - -|f8f2 f1f2 h4f2 h2h1 b8b2 c3b2 f2b2
1629|6|h5g6|8/7p/4ppk1/3p4/Pp1q4/1P3K1Q/5P1P/8 w - -|h3g4 d4g4 f3g4
1629|MPs|h4h3|r5rk/ppp2Q1p/3pNPp1/2b5/4P1b1/7q/PPP3nP/R4R1K w - -|f7g7 g8g7 f6g7 h8g8 f1f8 a8f8 g7f8q
1629|MW|d6e7|8/4q3/5rpQ/5k2/2p4P/P1N2P1K/1P4P1/5b2 w - -|h6g5 f5e6 g5d5
1629|M|g7f6|R6N/ppp4p/2k1pQ2/1b2P3/2q5/8/PPP3PP/RN4K1 b - -|c4d4 f6f2 d4d1 f2e1 d1e1
1629|af|c2c4|5r1k/p5pp/6p1/P2Pn3/r1P1P1P1/5P1P/4KR2/2R5 b - -|a4a2 e2e3 a2f2 e3f2 e5d3 f2e3 d3c1
1629|dr|g5g6|1k6/ppb5/2p3Q1/7p/P2N2n1/2P5/1P3r2/6K1 b - -|c7h2 g1h1 f2f1 h1g2 f1g1 g2h3 g4f2 h3h2 g1g6
1629|e6|f1b1|3Q4/8/5pkp/6p1/8/7P/6PK/1q6 w - -|d8g8 g6f5 g8h7 f5e5 h7b1
1629|h|d8b6|r4rk1/pp1n1ppp/1q2p3/2b5/8/2P2N2/PP3PPP/R1BQ1RK1 w - -|d1d7 f8d8 d7a4
1629|x|f2g3|5r1k/pp3qp1/3Q3p/3P4/1PP5/6bP/P5P1/5R1K w - -|d6f8 f7f8 f1f8
1630|df|g8f8|r4k2/pppRNrp1/7p/4b1p1/8/P7/1PP2P1P/5RK1 w - -|e7g6 f8e8 d7f7 e5h2 g1h2 e8f7 g6e5
1630|h|f4d6|r3r1k1/1p1n1ppp/3B4/1ppP1b2/Q7/2P3P1/5P1P/4RRK1 b - -|b5a4 e1e8 a8e8
1630|r|g5e7|5k2/4b3/3BB1p1/1b1p4/rp1Pp3/2P5/1P6/1K5R w - -|h1h8 f8g7 d6e5 e7f6 h8g8
1631|M2O|c6f3|3k4/ppp2r1p/8/6n1/3B4/5b2/PPP3PP/2KR4 w - -|d4f6 d8e8 d1d8
1631|Mas|e3c5|r1bqk2r/1p3pp1/p1p5/2B1p3/4P3/2NB2p1/PPP2PP1/R2Q1RK1 b kq -|h8h1 g1h1 d8h4 h1g1 h4h2
1631|Ms|f2g3|1k3rr1/1p1n2q1/p1bNQ3/2p5/P1B5/2PP2P1/1P5P/R4RK1 b - -|g7g3 h2g3 g8g3 g1h2 g3g2 h2h3 f8h8 e6h6 h8h6
1631|fs|d6f4|r2qr1k1/pp3p1p/1np3pB/3p3n/3P1b2/2PQ1P2/PPBN1PRP/6RK w - -|g2g6 f7g6 g1g6 g8f7 d3f5 d8f6 g6f6
1631|m|g4d4|4rrk1/6p1/3p1q1p/8/pPPQ4/P4P1P/6P1/1R1R2K1 b - -|e8e1 g1h2 f6d4 d1d4 e1b1
1631|ph|g4f3|r3r1k1/ppp2pp1/5q1p/n2Pp3/1b2P3/P1NB1b2/1PQ2PPP/R3K2R w KQ -|a3b4 a5b3 c2b3
1631|q1|a2b2|8/8/7p/2Pk4/3P2p1/8/1K4P1/8 b - -|h6h5 b2c2 h5h4 c2d1 h4h3 d1e1 h3h2
1631|z1|g3f3|8/8/5kp1/7p/5P1P/5K2/8/8 b - -|f6f5 f3g3 f5e4 f4f5 g6f5
1632|M7|d3e4|8/8/Q7/3r1p2/3rk1p1/8/5PK1/8 w - -|a6e2 e4f4 e2e3
1632|Mas|f1c4|2rk3r/p1bq4/8/6R1/2QP4/4PpP1/PP3P2/R5K1 b - -|h8h1 g1h1 d7h3 h1g1 h3g2
1632|M|e6g4|3r4/2q2prk/5R1p/1p2P2Q/p2P2b1/2P5/1P5P/2K5 w - -|f6h6 h7g8 h6h8
1632|c|d4d5|2r5/1p2ppkp/p3b1p1/3P2q1/4P1N1/P4P1P/1P2R1P1/3Q2K1 b - -|c8c1 d1c1 g5c1
1632|c|f8b8|1r4k1/1B3ppp/pP2p3/4r3/2Pp4/3P4/2K4P/R7 w - -|a1a6 g8f8 a6a8
1632|e|d3d5|r5k1/2q1bppp/4n3/2PQ4/p7/B7/P2N1PPP/1R4K1 b - -|a8d8 d5e4 d8d2
1632|z1|e7d6|8/8/3k3p/1p1p1ppP/1P6/2P1KPP1/8/8 w - -|e3d4 d6e6 d4c5 e6e5 c5b5
1633|P4|d6c6|8/8/2K5/3P4/2pk4/1p6/8/1B6 b - -|c4c3 d5d6 c3c2 d6d7 c2c1q
1633|cD|e6e5|8/p1k5/1p6/1Pp1R1b1/5Np1/1P2p1P1/PK4P1/4r3 b - -|g5f6 f4d5 c7d6
1633|i|c6a5|r2q1rk1/1b2bppp/p3pn2/n2p4/Pp1P1B2/5NP1/1P1NPPBP/2RQ1RK1 w - -|f4c7 d8e8 c7a5
1633|q|c8c1|6k1/3pbppp/4p1b1/3pP3/P2P4/1p6/5PPP/2rRN1K1 w - -|d1c1 b3b2 c1c8 e7f8 c8b8 b2b1q b8b1 g6b1 a4a5 f8c5 d4c5
1634|1|e3e4|8/5p1p/6p1/2k1P3/pp2PPP1/3K4/1P5P/8 b - -|a4a3 b2a3 b4a3 d3c3 a3a2 c3b2 c5d4 e5e6 f7e6 b2a2 d4e4
1634|D4|d6c5|8/7p/1p2k1p1/2b2p2/2PB1P2/2K3P1/7P/8 w - -|d4c5 b6c5 c3b3
1634|MsO|c5e7|5rk1/2R1Q2p/bP2p1p1/p3P1q1/P2Pp3/4P3/6PP/4R1K1 b - -|g5e3 e1e3 f8f1
1634|P|c4c5|R7/1pp1Pkp1/pb3n1p/2q5/8/7P/PP3PP1/4R1K1 w - -|a8f8 f7g6 f8f6 g6f6 e7e8q
1634|c|f7e7|r1b5/p1p1k1p1/2p2p2/4pP1Q/2P1q1P1/8/P2BB1P1/b2K4 w - -|d2b4 c6c5 b4c5 e7d8 h5h8 d8d7 h8g7 d7c6 e2f3 e4f3 g2f3
1634|d|b3d5|5k2/R4Pp1/4p2p/2NbP3/p5r1/4K3/8/8 w - -|c5d7 f8f7 d7f6 f7g6 f6g4
1634|d|e4f4|1r6/3r1pk1/3p2pp/1p2p3/1Rb2q1N/2P3Q1/5PPP/1R4K1 w - -|g3f4 e5f4 b4c4 b5c4 b1b8
1634|e|c7c6|2r5/1p3pk1/1nq3p1/4p2p/pQ2N2P/P1P3P1/1P3P2/3R2K1 w - -|d1d6 c6c4 d6b6
1634|kafs|d2g5|4r1k1/ppp3p1/3pq3/4n1Q1/7R/2P3PP/P1P4K/5R2 b - -|e5f3 f1f3 e6e2 h2g1 e2f3
1634|pq|b7h7|5k2/7R/5p1p/4n1pP/6P1/6K1/8/8 b - -|e5f7 g3f3 f8g8 h7h6 f7h6
1635|1|a2a3|8/8/2p5/pk1p2p1/3Pp1P1/PPP1K1P1/8/8 b - -|a5a4 c3c4 d5c4 b3c4 b5c4 e3e4 c4b3 d4d5 c6d5
1635|M|f1e1|5k2/4pp2/8/1P1P4/4P2n/6p1/4Nr2/3RK3 b - -|h4f3
1635|x|d3c4|3rr1k1/p4ppp/1p6/3P4/b1BqP3/7P/P1Q2PP1/3RR1K1 b - -|d4d1 c2d1 a4d1
1636|M2|f2g3|N4k1r/pp3pp1/3p4/2b4p/2BnPp2/6P1/PPP3PN/R2Q1RK1 b - -|d4e2 g1h1 e2g3
1636|Mas|d5c6|2qr3r/Q4p2/2P2k2/5pp1/4P3/2N3b1/PP4P1/2R2RK1 b - -|h8h1 g1h1 d8h8 h1g1 h8h1 g1h1 c8h8 h1g1 h8h2
1636|k|d2b3|1r2k2r/pppq3p/2nb1p1p/3p1p2/Q2P3N/1NP1P3/PP3PPP/R4RK1 b k -|b7b5 a4a6 b8b6
1636|v|d4f5|8/1p6/p1p3kP/4Pn2/6K1/8/3B4/8 w - -|h6h7 g6h7 g4f5
1636|zD1|b4a5|8/8/2p1k1pp/K1P2p2/5P1P/6P1/8/8 b - -|e6d5 h4h5 g6h5 a5b6 h5h4 g3h4 h6h5
1636||e7c7|2Q5/2r4k/pb3p1p/1p2qNp1/8/1P4PP/1P3P1K/3R4 w - -|d1d7 c7d7 c8d7 h7g6 f5e7 e5e7 d7e7
1637|1|a6a5|8/1p5p/5pp1/p7/2P1PP2/1k1K4/6PP/8 w - -|e4e5 a5a4 e5e6
1637|D|g2g4|4r3/b7/p1p4p/3p1k2/6PP/1PP1pP1K/PN6/4R3 b - -|f5f4 h3g2 e3e2 b2d3 f4e3 d3c1 e3d2 e1e2 e8e2 c1e2 d2e2
1637|M2fO|f5e4|2r4r/k3b3/p5bp/4P1p1/3Rp3/1R3P2/PP3BPP/1K6 w - -|d4d7 a7a8 d7a7
1637|Mx|d8c7|8/2Q2ppk/4p2p/3pP3/3Nn3/3qBN2/5PPP/1rR3K1 b - -|d3d1 f3e1 d1e1 c1e1 b1e1
1637|kq|e7f8|5k2/r4p2/4p1p1/2p1q3/2R4Q/2p3PP/5P1K/8 w - -|h4d8 f8g7 c4h4 e5h5 h4h5
1637|qs1|h2h3|8/8/6kp/ppp1p3/4P1PK/PPP4P/8/8 b - -|b5b4 c3b4 a5a4 b3a4 c5c4 h4g3 c4c3 g3f3 c3c2
1637|q|h7g8|rn1q1rk1/pb1p2p1/1p2p3/3nPpN1/1b1PN3/8/PP3PPP/R1BQ1RK1 w - -|d1h5 d8g5 e4g5
1638|D5|h7h6|8/1N6/p5pk/1p5p/1P3Kp1/8/P7/8 w - -|b7c5 g6g5 f4g3
1638|MU|g4h4|r5k1/6pp/p1p1p3/2N1P2q/2Q4R/7K/PP1Bnr1P/R7 b - -|h5f3
1638|Mah|f4e5|5r1k/ppr1nQp1/b5Pp/4qp1P/8/2P5/P7/1K1R4 w - -|f7f8 e7g8 f8g8 h8g8 d1d8 e5e8 d8e8
1638|MsB|f8e7|2kr3r/pp1nb2q/2p3p1/5p2/3P1B2/3B1QN1/PPP2PP1/R5K1 w - -|f3c6 b7c6 d3a6
1638|MsC|d4c3|2rqr1k1/pb2bppp/1p2p1n1/4P1PQ/5P2/2pB3R/PP1N3P/R1B3K1 w - -|h5h7 g8f8 h7h8 g6h8 h3h8
1638|M|f6f3|r3r1k1/pp3pp1/2p4p/3p4/3P3b/P3Pq2/1PQK1PR1/6R1 w - -|g2g7 g8f8 c2c5 e8e7 g7g8
1638|z1|c4c5|8/5p2/8/2k1K1p1/6P1/8/8/8 w - -|e5f6 c5d5 f6f7 d5e5 f7g6 e5f4 g6h5
1639|1|e4f4|8/2k5/3p2p1/pp1P2Pp/2p2K1P/P1P5/1P6/8 b - -|c7b6 f4e3 b6c5
1639|6|g3e3|8/6kp/4pp2/2P5/4Qp2/4q2P/6P1/6K1 w - -|e4e3 f4e3 c5c6 e3e2 g1f2 g7f8 c6c7 e2e1q f2e1
1639|Mr|c7f4|8/6k1/p1r1pr2/3p3Q/1p1P1qP1/2P5/PP5R/6K1 w - -|h5h8 g7f7 h2h7 f7g6 h8g8
1639|c7|g7g6|2rR4/2P2p2/4q1kp/4P1p1/6P1/7P/5PK1/2R5 w - -|d8d6 g6h7 d6e6
1639|kq|e3c4|3r2k1/5p1p/p1b1p1p1/8/2N3Q1/6RP/PPPq1PP1/6K1 b - -|d2e1 g1h2 d8d1 g4d1 e1d1
1639|vP|a1h1|8/4k3/4p3/4P2p/2NP1p2/7r/p3K2P/7R b - -|h3h2 h1h2 a2a1q
1640|D1|g6g5|8/7K/5k2/5ppp/7P/6P1/6P1/8 w - -|h7h6 g5h4 g3h4 f5f4 h6h5 f6f5 h5h6 f5g4 h4h5
1640|Mf|d5e3|r2qkb1r/ppp1p1p1/4b3/4Np2/3Pn3/4n3/PPP1BPPP/R2QK2R w KQkq -|e2h5 h8h5 d1h5 g7g6 h5g6 e6f7 g6f7
1640|eqr|g7g6|r1bq1rk1/1p1p4/p3p1p1/4PpP1/2PP3Q/R7/6PP/5RK1 w - -|a3h3 d8e7 h4h8 g8f7 h3h7 f7e8 h7e7
1640|iks|f5f4|r2q3r/2pbk3/p3p3/4P3/5p2/3B2N1/PP4Q1/R5K1 w - -|g3f5 e6f5 g2g7 e7e8 g7h8
1640|i|c3a4|3r1k1r/p3np1p/2nNbbpP/4p3/N1P1P3/4B3/Pq3PP1/R2QKB1R b KQ -|b2b4 e3d2 b4d6
1640|vD3|d5f5|8/7p/5Pk1/5R2/4K3/8/8/6r1 b - -|g1e1 e4d5 g6f5 f6f7 e1d1 d5c6 d1d8
1640|vf|h8h5|r5k1/2q2p2/2p1pQp1/2NpP2r/pPb5/P3R3/5PP1/4R1K1 w - -|c5e6 f7e6 f6g6 c7g7 g6h5
1641|3|f7a7|2k5/R7/8/3K4/1P6/p5P1/7P/r7 b - -|a3a2 h2h4 a1d1
1641|Mas|f6d5|r3b1k1/4q1p1/1p1p2P1/rPpn1pQ1/p1P1pP1R/R3P3/4B1K1/8 w - -|h4h8 g8h8 g5h5 h8g8 h5h7 g8f8 h7h8
1641|p|b8a6|6k1/4pp1p/n2p1np1/2pP4/4P3/r1N5/P2N1PPP/2R3K1 w - -|d2c4 a3c3 c1c3
1641|vf|g7g6|2r1kbnN/ppq2p1p/4p1p1/3pP3/3P2P1/P4Q1P/1P3PBK/2n2R2 w - -|f1c1 c7c1 f3f7 e8d8 f7f8 d8d7 f8d6 d7e8 d6e6
1642|afr|f5f6|8/6R1/5kr1/pppb4/3p4/P2P2N1/1PP5/2K5 w - -|g3h5 f6f5 g7g6 f5g6 h5f4 g6f5 f4d5
1642|e3|h6h5|6R1/8/5K2/7k/5P1r/8/7p/8 w - -|f6f5 h4f4 f5f4 h2h1r g8h8 h5g6 h8h1
1642|q|d3h7|8/p4kpB/1p2p3/4P3/1P1n2P1/6KP/P7/8 b - -|g7g6 g3f4 f7g7
1642|r4|h6f4|8/8/1k1K4/4p3/2P1Pb2/8/8/8 w - -|c4c5 b6b7 d6d7 f4d2 c5c6 b7b6 c6c7
1642|v3|c5c1|8/8/8/p7/4pp2/3p1k2/1R1K1P2/r1R5 b - -|e4e3 d2d3 a1c1 f2e3 f4e3
1642|xfs|f1e1|2rr2k1/pp2pp1p/1qn1b1pb/8/3PP3/2N1PN1P/PP1QB1P1/R3R1K1 b - -|c6d4 f3d4 d8d4 d2d4 h6e3 d4e3 b6e3
1643|Mas|f1f2|1k4q1/p1p1Q3/1p1p1n2/8/2P4p/2P3rP/PP3R1K/4R3 b - -|g3h3 h2h3 g8g3
1643|MrL|c8d7|6r1/3k3p/8/1N6/5Nn1/p5P1/7r/2R3K1 w - -|c1c7 d7e8 b5d6 e8f8 f4e6
1643|PD6|g4f5|8/8/3QP3/2K2q1k/7p/8/8/8 w - -|d6d5 f5d5 c5d5 h5g6 d5d6 h4h3 e6e7 g6f7 d6d7 f7f6 e7e8q
1643|af|e2f4|4rrk1/1p4q1/p1p2n1R/2Pp1p2/3P1N2/5P2/PP4P1/4RK1Q b - -|e8e1 f1e1 g7g3 e1d1 g3f4 h1h4 f4h4
1643|a|c3d5|r1bq1r1k/ppp3pp/2np1n2/2bNp1B1/4P3/5NPP/PPP2PB1/R2QK2R b KQ -|c5f2 e1f2 f6e4 f2g1 e4g5 f3g5 d8g5
1644|D6|f7g7|8/6qk/6pp/4Q3/3p4/3P3P/6PK/8 w - -|e5g7 h7g7 h2g3 g6g5 g3f3
1644|MB|a6a3|2r3k1/4bppp/8/2r2bP1/3p3P/Q1B5/PP1N1P2/2KR3R b - -|c5c3 a3c3 c8c3 b2c3 e7a3
1644|Mas|g7f6|r5rk/5p1p/2p1qp2/1p2P3/p1nP2RQ/2P2P2/7P/6RK w - -|h4h7 h8h7 g4h4
1644|MsO|c1c2|5rk1/2R2ppp/3B4/2pQ4/8/4PP1P/1qr3PK/8 w - -|d5f7 f8f7 c7c8 f7f8 c8f8
1644|Ms|d3e4|r1b2rk1/ppp2ppp/1n6/7Q/4q3/6P1/PP4PP/3R1R1K w - -|h5f7 f8f7 d1d8 e4e8 d8e8 f7f8 f1f8
1644|P|d8d6|2r3k1/PR4pp/2nr4/1K2p1P1/2pp3P/8/5P2/R7 w - -|a7a8q c8a8 a1a8 d6d8 a8d8
1644|e|h7g7|r7/4bpk1/3p4/1p2p3/1p2P3/1q2BP1R/1PrQK3/5R2 w - -|f1g1 e7g5 g1g5 g7f8 h3h8 f8e7 h8a8 c2d2 e3d2
1644|g|d2c4|r4rk1/2p4p/p2p2pb/1p1Pp3/1PN1N2q/P2QP2P/2P3P1/2R2RK1 b - -|b5c4 d3c4 h6e3
1645|4|d6c7|8/B1k5/1p3pp1/1P5p/P7/3K3P/5bP1/8 w - -|a4a5 b6a5 a7f2
1645|MO|g8g2|r7/1p2kp1p/pBb1pp2/5P2/4q3/8/PPPR1QrP/3R3K w - -|f2c5 e7e8 d2d8 a8d8 d1d8
1645|Ms|c5g5|4r1k1/3R2p1/p4pPp/6q1/2p1p1Q1/2P5/PP4PP/7K w - -|g4e6 e8e6 d7d8 e6e8 d8e8
1645|Mvdcs|h8g8|r2qnrk1/p1p2Nbp/1p2p3/8/3P4/5Q2/PPP2P1P/2KR2R1 w - -|f7h6 g8h8 f3f8 g7f8 h6f7
1645|Mxs|f4e5|2kr4/pb1p2pp/1p1Q4/3BB3/8/2P5/P1r2qPP/R5NK b - -|f2g2 d5g2 b7g2
1645|M|d7d6|r2r2k1/1p2Rppp/p2q4/3p4/1P1b4/P4Q2/5PPP/4R1K1 w - -|f3f7 g8h8 e7e8 d8e8 e1e8 a8e8 f7e8 d6f8 e8f8
1645|M|f2e3|3r3k/5Qpp/5p2/2P1p3/6R1/p3P1P1/6KP/Bq6 b - -|d8d2 g2h3 b1f1 h3h4 d2h2
1645|M|h5g6|3rr1k1/ppp2p2/2n3P1/1Q6/5Pp1/2N1q3/PPP1P3/3RKB1R b K -|e3g3
1645|afrs|g5e6|1k1q2rr/1b2bR2/p3N3/1p1pP3/3Q3P/1P1P4/P1P3B1/2R3K1 b - -|g8g2 g1g2 d8g8 e6g5 e7g5
1645|cr|e5c7|3k4/1pq2Bbp/1Q4p1/8/4p3/B1r1P1P1/5P2/6K1 w - -|a3e7 d8c8 f7e6 c8b8 e7d6 c3c6 d6c7
1645|zD|f5f4|8/8/5k2/8/5r2/5KP1/8/8 w - -|f3f4 f6g6 f4g4
1646|Mas|f6h5|5b1r/1r2p1pk/R7/6Pn/8/2N5/3B4/5RK1 w - -|g5g6 h7g8 f1f8 g8f8 a6a8 b7b8 a8b8
1646|MxsO|g2h2|5R2/1pk5/p1b1p3/3qP1p1/PP1P3r/2P5/5Q1R/6K1 b - -|d5h1 h2h1 h4h1
1646|ev|a7a6|8/1p5p/p5pB/2n1kp2/3b4/1P3P1P/P1K1B1P1/8 w - -|h6g7 e5d6 g7d4
1646|f|d7c5|r2qkb1r/pp3pp1/4p3/2npPnPp/7P/2NQBN2/PPP2P2/R3K2R w KQkq -|e3c5 f8c5 d3b5 d8d7 b5c5
1646|hD|d6c7|1r6/1pk3rP/p1n5/5N2/P7/8/6PK/2R5 w - -|f5g7 b8h8 g7e6 c7d6 e6g5
1646|vP|c5c4|4R3/5pkp/pq1P2p1/1p6/2p5/5BB1/Pb3PPP/6K1 w - -|d6d7 b2f6 g3e5 f6e5 d7d8q b6d8 e8d8
1646|zD|b6b3|8/8/8/2pbk3/8/1RK5/8/8 b - -|d5b3 c3b3 e5d4 b3c2 d4c4
1647|Mf|g8f7|8/5kpp/p1n5/1pp5/6Q1/P4P2/1bPq1P1P/4R1K1 w - -|g4e6 f7f8 e6e8
1647|M|g1f2|r3r1k1/ppq3pp/5p2/2Pp4/5b2/2P2N1b/PP1NBK1P/R2QR3 b - -|f4e3
1647|e|g7d7|r4k1r/pp1R4/1qn1ppB1/3p4/1b1P4/2N1PNP1/P1R2PP1/3QK3 b - -|h8h1 e1e2 h1d1 d7f7 f8g8
1647|h|f6h4|1B6/pp3p1k/4b1pP/5q2/3p3b/1P3QKP/P4P2/6N1 w - -|g3h4 g6g5 h4g3
1647|m|e6e5|2r2r1k/6pp/8/1pq1Q3/8/2P4P/6P1/R3R2K b - -|f8f1 h1h2 c5e5 e1e5 f1a1
1647|vc|d6e6|r4r2/p6p/4qk2/2pR1p2/2p4P/8/PP3PQN/6K1 w - -|g2g5 f6f7 d5f5 f7e8 f5e5
1648|D|f7f5|4n3/8/3k2p1/p1pP1pPp/PpP1K2P/1P6/6B1/8 w - f6|g5f6 e8f6 e4f4
1648|c|d8d7|7r/2prbkp1/p2p2np/3P1q2/2P1p3/4R1B1/PPQ2PPP/1K1R4 w - -|e3f3 f5f3 g2f3
1648|m|a7a3|8/2pkn1p1/1pn2p1p/1P2p3/2N1P3/r1PP1NPP/5K2/8 w - -|b5c6 e7c6 c4a3
1648|q3|h2h4|8/7R/8/p3r1p1/K4k1P/8/P7/8 b - -|g5g4 h4h5 g4g3
1648|q4|e4g6|8/8/6B1/K3k2p/5pp1/5P2/6P1/8 b - -|g4f3 g2f3 h5h4 g6d3 h4h3 d3f1 h3h2 f1g2 e5d4 a5b5 d4e3 b5c4 e3f2
1648|x|f4g5|6k1/6pp/8/1pN2RK1/1Pb4P/6P1/5r2/8 b - -|h7h6 g5g6 c4f7 f5f7 f2f7
1648|zD4|d7g4|8/4k3/3p1p2/1p5p/1P1KP1b1/4P3/6P1/3B4 w - -|d1g4 h5g4 d4d5 e7d7 g2g3
1649|5|c4e5|8/5N2/5p2/1p2n2P/4pkP1/8/4K3/8 w - -|f7e5 f4g5 e5f7 g5g4 h5h6
1649|7|a6a5|8/8/8/pP2kp2/P2q2pp/KR6/1R5P/8 w - -|b5b6 d4d6 a3a2
1649|D|c6d6|8/KQ6/1n1k4/8/8/P7/8/6q1 w - -|b7b6 g1b6 a7b6 d6d7 b6b7
1649|Mcs|f5g6|5r1k/2p1q1pp/ppPp2b1/8/3Q1RP1/1P3P1P/PB6/6K1 w - -|d4g7 e7g7 f4f8
1649|Md|e5f5|4r1k1/2p2p2/bp1p1P1p/p2B1rP1/2P3Q1/6PK/1q6/8 w - -|g5h6 f5g5 g4g5 g8h8 g5g7
1649|Ms|a1f1|2r3k1/pp1b1rpp/4p3/3pBq2/3P3Q/6R1/PP3PPP/5RK1 b - -|f5f2 f1f2 c8c1 f2f1 c1f1
1649|Ms|a8f8|5rk1/1p3ppp/p7/3n2PQ/4q3/5R2/P6P/2R4K w - -|h5f7 f8f7 c1c8 e4e8 c8e8 f7f8 f3f8
1649|gc|a1e1|7k/6p1/p6p/4Q3/2P5/3r1pPP/1P2qP2/4R1K1 b - -|d3d1 e5e2 f3e2 g1g2 d1e1
1649|gf|c7b6|8/6Q1/pk1q4/1pnbr1N1/2p5/2P4P/PP3PP1/3R2K1 w - -|g5f7 e5e7 f7d6 e7g7 d1d5
1649|h|d8d3|r4rk1/p4pbp/b1n1p3/2p5/Qp6/2PqNN2/PP3PPP/R1B2RK1 w - -|a4c6 f8c8 c6a4
1649|h|e6f5|2r3k1/1prb2pp/pq6/3n1p2/1P1PQb1P/P2B1N2/3B4/R4RK1 w - -|e4d5 d7e6 d5a5 b6a5 b4a5 f4d2 f3d2
1649|im|d7d8|3R1r1k/pQ4pp/8/4Pp2/5n2/PBq5/2P2PPP/2KR4 b - -|c3a1 c1d2 f8d8
1649|ir|e7d6|r6q/pp6/3k2p1/3B1b2/2Pp1P2/3P4/PP4P1/n3Q1K1 w - -|e1b4 d6d7 b4b7 d7d8 b7a8
1649|vd|f2c5|5Q2/pp3p2/1kpN1q2/2b1p3/4Pp2/3P4/PPP5/2K5 w - -|d6c4 b6c7 f8c5
1650|fr|h2h4|8/pp3k2/2pB4/8/2P3RP/1n4P1/r7/5K2 b - -|b3d2 f1e1 d2f3 e1d1 a2d2 d1c1 d2d6 g4f4 d6f6
1650|f|e6c6|8/p2R4/q1r3k1/4Bp1p/3p1P2/7P/6P1/2R4K w - -|c1c6 a6c6 d7d6 c6d6 e5d6
1650|f|h3g4|r3r1k1/5p1p/3P4/4P2R/1p1K2bp/1Pp5/p1B5/R7 w - -|h5g5 g8h8 g5g4
1650|ke|g5h5|8/8/1r6/1P5k/8/5PK1/2r5/1R3B2 w - -|f1d3 c2d2 b1h1 h5g5 f3f4 g5f6 h1h6 f6e7 h6b6
1650|vf|a1a6|2kr2r1/2pq1p2/R2p4/5N1n/3PP2p/5P2/3Q1P2/2R2K2 b - -|d7b5 d2e2 g8g1 f1g1 b5e2 a6a8 c8d7 a8d8 d7d8
1650|x4|d6e5|8/8/1p4b1/p2Pp1p1/P2k2Pp/1P3K1P/4B3/8 w - -|d5d6 g6e4 f3f2 e4c6 e2b5 d4d5 d6d7 c6d7 b5d7
1651|D4|b2c3|8/8/8/8/1kp5/1pBp4/3K4/8 b - -|b4a3 d2c1 a3a2
1651|D5|f4d3|8/8/3k4/P1pP1p2/1nK5/3N4/8/8 b - -|b4d3 c4d3 d6d5 a5a6 d5c6 a6a7 c6b7 a7a8q b7a8 d3c4 f5f4
1651|D|b5d5|8/8/8/3r4/2pKPkP1/8/8/8 w - -|e4d5 c4c3 d4c3 f4e5 c3c4
1651|MW|c7b6|4r3/5pp1/Qp2k3/5q2/4p2p/7P/PP4P1/3R3K w - -|a6b6 e6e7 b6d6
1651|Mc|c3b2|Q7/5r1k/3q2p1/2pP2Rp/5p2/7P/1pB3P1/4r1NK w - -|g5h5 h7g7 a8h8
1651|Mq|c6c5|8/pp6/6R1/2k2pp1/2P1pr2/1P3n2/PK6/8 w - -|b2c3 a7a5 a2a3 e4e3 b3b4 a5b4 a3b4
1651|ea|f1f4|1k5r/pp6/2q4p/4P3/2pP1R2/2P5/PPQ4P/6K1 b - -|h8g8 g1f1 c6h1 f1e2 g8g2 f4f2 g2f2 e2f2 h1h2 f2e3 h2c2
1651|ev|g3g4|7k/6p1/p2P2Qp/1p6/6K1/1N2q3/P6P/8 b - -|e3g1 g4f5 g1b1 f5e6 b1g6
1651|h|f1f6|2rq1rk1/5pb1/2bppRpB/p5N1/Pp2P2Q/3P2N1/1P4PP/R5K1 b - -|d8f6 h6g7 f6g7
1651|z1|d3d4|8/8/p3pk2/1pp4p/3PKPpP/PP4P1/8/8 b - -|c5c4 b3c4 b5c4 e4e3 f6f5 e3d2 f5e4
1652|M2|g1g2|r4rk1/bpp2ppp/p1b1p3/P2nP3/8/1N4P1/1PP1QPKP/R1B2R2 b - -|d5f4 g2g1 f4e2
1652|MH|d4a4|6k1/2R3p1/4p1Np/p1P4P/r7/6r1/2K5/8 w - -|c7c8 g8f7 c8f8
1652|Mc|d7d3|3r2k1/1pp3pp/5n2/p1q5/2P5/1P1r1P1P/1Q2K1R1/6R1 w - -|g2g7 g8h8 g7g8 d8g8 b2f6 g8g7 f6g7
1652|Mc|f1f2|2r2rk1/1b2p3/p2p2p1/3N4/2PbqB2/1P4Pp/P2Q1R1P/4R1K1 b - -|e4g2
1652|PD1|f3f2|8/8/7p/6PP/4p2K/8/5k2/8 w - -|g5g6 e4e3 g6g7 e3e2 g7g8q e2e1q g8g3 f2f1 g3e1 f1e1 h4g4
1652|i3|b3b4|8/8/8/P2k2p1/1P3r2/2K5/1R3P2/8 b - -|f4f3 c3d2 f3f2
1652|q|f1b1|1r4k1/5pp1/Bb1q3p/1Q1Pp3/2P5/5P1P/6P1/1R5K b - -|b6c7 b5b8 c7b8
1652|s|f7f5|r4rk1/1b2q1p1/1bp1p2p/p1p2pNQ/P3N3/1P1P2PP/2P2P2/R4RK1 w - -|h5g6 h6g5 e4g5 e7g5 g6g5
1653|5|d4c5|2N5/pp6/3Pk3/1PK2p2/6p1/8/P7/8 b - -|g4g3 d6d7 e6d7
1653|Mvs|e7f7|5r1k/2q2rp1/4p1Rp/p1p4Q/P2p3R/1P1P4/2P3PP/6K1 w - -|g6h6 g7h6 h5h6 f7h7 h6f8
1653|Mv|e3f1|r2q3k/1p1b2p1/p1p3B1/3p4/1PPP4/P7/1B2Q1PP/5nK1 w - -|e2h5 h8g8 h5h7 g8f8 h7h8 f8e7 h8g7 e7d6 g7e5
1653|M|d7f8|3r1n2/p6k/1p2Q1Rp/2p2r2/3P4/8/PPBKN3/5q2 w - -|e6g8
1653|M|f8g7|1n5r/6kp/1q1p4/3bn3/Bp5Q/8/1PPK2PP/5R2 w - -|h4f6 g7g8 f6f8
1653|P|e8f7|6k1/4Pqp1/7p/8/8/3Q4/1q3r1P/4R1K1 w - -|e7e8q f7e8 e1e8 g8f7 d3d7
1653|ir6|h1h7|5Q2/1k3p1q/4pPp1/3p4/2p2P2/5PK1/8/8 w - -|f8g7 h7h1 g7f7 b7b6 f7e6
1654|2f|g3f4|1k6/p1p1rppp/B1Q5/8/5K2/5P2/Pq4rP/1R5R b - -|g7g5 f4f5 e7e5 f5f6 e5e6 f6f7 e6c6
1654|D5|d6f5|8/8/8/1K3N2/8/4kp2/8/8 b - -|e3f4 f5d4 f3f2
1654|M2|h8h7|r2q4/1pp3pk/p3b1Np/b3P3/3n4/4B2P/PPQ3P1/5RK1 w - -|g6f8 h7h8 c2h7
1654|f|c8e8|4Q3/5ppk/1p4np/2b5/8/5BP1/4R1KP/3q4 b - -|d1g1 g2h3 g1f1 f3g2 f1f5
1654|z1|c5c6|8/4p3/2K5/p2Pk3/1p6/1P6/P7/8 b - -|e5d4 c6d7 d4d5 d7e7 d5d4 e7d6 d4c3 d6c6 c3b2
1655|Mas|f4e6|1k1q3r/1p3p2/p2pN1p1/2p5/2Pb4/1P6/P2PQ1PP/4RR1K b - -|h8h2 h1h2 d8h4
1655|Pq|c5e4|8/8/8/p4b2/1k1KN3/6P1/8/8 b - -|f5e4 d4e4 a5a4 e4d3 b4b3 g3g4 a4a3 g4g5 a3a2 g5g6 a2a1q
1655|xf|g7h6|4r3/p1b1r3/6pk/1pp4p/4N1P1/2P4K/PP2R1P1/4R3 w - -|g4g5 h6g7 e4f6 e7e2 f6e8 e2e8 e1e8
1656|7|f5f4|8/8/8/2q3p1/5kP1/5P1P/4R3/5K2 w - -|f1g2 c5d5 e2e4 d5e4 f3e4
1656|Mas|c8c6|4kr2/4n2p/pNr1Q1p1/q3p3/4P3/1P3P2/1PP3PP/1K1R4 w - -|d1d8 e8d8 e6d7
1656|Ma|h5g6|8/1p5p/p1p2Qqk/3p1pp1/1P1P1B2/2P4P/r4PPK/8 w - -|f4g5 h6h5 g2g4 f5g4 h3g4 h5g4 f6f4 g4h5 f4h4
1656|Ms|a6c5|r4rk1/p4p1p/1qpp1Qp1/2n5/1p6/1B6/PPP1RPPP/4R1K1 w - -|b3f7 f8f7 e2e8 a8e8 e1e8 f7f8 f6f8
1656|f|d3e2|5r1k/1p3ppp/p3p2n/3pP1Q1/5P2/1P3N1P/P1r1q1P1/R4R1K w - -|f3d4 e2e4 d4c2
1657|Mr|d4a1|r4k1r/ppp2b1p/8/6Q1/8/1P6/P1PP2PP/qNB4K w - -|c1a3 c7c5 a3c5 f8e8 g5e7
1657|Ms|a8e8|4r1k1/2pN2pp/p1P1p3/1p1p2q1/3bp3/7Q/PP4PP/5R1K w - -|h3e6 e8e6 f1f8
1657|e|c5c6|8/3N2p1/p1P2pk1/1p1Qp3/1q5p/4KP2/6PP/8 b - -|b4e1 e3d3 e1d1 d3c3 d1d5
1657|fr|e8e7|6k1/p2nr2R/1p2p1p1/2p3q1/6n1/2N5/PPP2P2/1K5R w - -|h7h8 g8f7 h1h7 f7f6 c3e4 f6f5 e4g5 e7h7 g5h7
1657|h|e6f4|7k/1p5p/1q6/3PP3/5n2/6pP/2PQ4/5K2 w - -|d2f4 b6b1 f1g2 b1c2 g2g3 c2d3 f4f3
1657|vr|e8e2|7k/p4p2/1p1p1b2/3P1Np1/6Q1/6P1/Pq2r1PP/5RK1 w - -|g4h5 h8g8 f5h6 g8g7 h5f7 g7h6 f1f6 b2f6 f7f6
1658|1|e7f7|8/3p1k2/8/4PK1p/7P/8/8/8 w - -|f5g5 f7e6 g5h5 d7d5 e5d6
1658|c7|d1e2|6k1/6p1/p1r2p1p/Pp2P3/1P6/3Q1P1P/4K1P1/2r5 b - -|c6c2 e2e3 c2c3
1658|m|d7d6|3r2k1/pp3ppp/2nr4/4q3/P1p5/8/3Q1PPP/3RR1K1 w - -|e1e5 c6e5 d2d6 d8d6 d1d6
1658||g1f1|6k1/pp5r/2p5/3pB1pr/2PP1pp1/N7/PP3PP1/3RRK2 b - -|f4f3 e5h2 h5h2 g2f3 g4f3 e1e8 g8f7
1659|7|c5c6|5k2/5p1p/2P3p1/8/P3Q3/7P/1r3rPK/8 b - -|f2g2 e4g2 b2g2 h2g2 f8e7 a4a5 e7d6
1659|Ms|g1h1|3r4/1kp2P2/p3n3/P1bp2p1/1p2n3/8/1PP1Q1PP/5R1K b - -|e4g3 h2g3 d8h8 e2h5 h8h5
1659|ear3|b3b2|1r1k4/6Rp/5R2/2p3p1/8/7P/1p4PK/4r3 w - -|f6f8 e1e8 f8e8 d8e8 g7g8 e8d7 g8b8 b2b1q b8b1
1659|i|e8e7|rn1q3r/p1ppkpQp/1p2p3/4P3/2PP4/2B5/PP3P1P/R3K1Nb w Q -|g7f6 e7e8 f6h8
1659|p|g3g2|rn2k2r/pp3pp1/2p1pnp1/8/3P2P1/5N1P/PPP2Bq1/R2QK2R w KQkq -|h1h2 g2h2 f3h2
1659|s|d6f5|r4rk1/1p3p1p/n4RpP/3P1N2/1P4q1/1KPQ4/6P1/4R3 b - -|a6c5 b4c5 g4a4 b3b2 a4a2 b2c1 a2a1 c1d2 a8a2 d3c2 a2c2
1659|vah|d3g6|5k1r/pp3p2/6B1/2P1n3/1P1q2p1/PQ6/3N2KP/4NR2 b - -|d4d2 f1f2 h8h2 g2h2 d2f2
1659|zD3|g4g3|8/8/8/6k1/7p/1R4rK/1P6/8 w - -|b3g3 h4g3 h3g3 g5f5 g3f3 f5e5 f3e3 e5d5 e3d3 d5c5 d3c3 c5b5 c3b3
1660|MA|e7d7|6k1/3R3p/p1pNpr2/2P5/1P4n1/P5P1/6KP/8 b - -|g4e3 g2h3 f6h6
1660|Md|h1g1|r3k3/ppp5/3p3B/4p3/6q1/3P1r1p/PPPQKP2/R5R1 b q -|f3g3 f2f3 g4f3 e2e1 g3g1
1660|Mr|b7b5|rnb4r/p3k2p/2p5/1p2pPpN/2B1P1P1/8/PPP4P/2KR4 w - -|f5f6 e7e8 h5g7 e8f8 d1d8
1660|M|h5d5|8/3B4/1k6/3R4/8/3pp2P/5r2/3K4 b - -|f2f1
1660|PDs3|f5e5|8/1p6/p7/P2Pk2p/3R2p1/1r4P1/5KP1/8 w - -|d5d6 e5d4 d6d7 b3b2 f2g1 d4c4 d7d8q
1660|e|c3e4|6k1/pp4pp/2b1p2r/8/1P1PN2b/P2K1B2/1B3qP1/R2Q4 b - -|c6b5 d3c3 f2e3 c3c2 b5a4 c2b1 a4d1
1660||d8d3|r5k1/pp2pr1p/4Q1p1/2p5/8/3q3P/P4PP1/B3R1K1 w - -|e6e5 f7f6 e5e7 f6f7 e7e5 d3d4 a1d4
1661|D4|f4e3|8/6B1/p1p5/1p6/1K1Pk3/4b3/PP6/8 w - -|b4c5 e3c1 b2b3
1661|Mf|d8d3|5r1k/1qp1n2p/1p4p1/p5Q1/2P3N1/3r2P1/5P1P/6K1 w - -|g5e5 f8f6 e5f6 h8g8 g4h6
1661|h|b4a6|8/pK3p2/n1P1k3/7p/5ppP/1P4P1/5P2/8 w - -|b7a6 e6d6 a6b7 f4g3 f2g3
1661|vdfr|a8e8|4rrk1/p1p5/1p5p/3q4/1P2N1P1/P2PQR1P/6K1/8 w - -|e4f6 f8f6 e3e8 g8g7 e8e7 f6f7 e7f7 d5f7 f3f7
1661|xer|h7g8|4r1kq/1p2r3/8/p6Q/P5P1/7P/5P2/4R1K1 w - -|h5e8 e7e8 e1e8 g8h7 e8h8
1662|Mas|f8g8|r5rk/2q1pp1p/2bp4/2n2P2/1pPpPB2/pP1P1BN1/P3K1P1/1R5R w - -|h1h7 h8h7 b1h1 h7g7 f4h6 g7f6 g3h5 f6e5 h6f4
1662|Mq3|e6d5|7r/p1p3rP/2R2p2/3kp3/3p4/P2P4/KP6/7R w - -|h1c1 e5e4 c1c5
1662|M|c8e6|r2q3r/p1b2pkB/1np1b1p1/1p1nP3/3P3Q/P1N5/1P3PPP/R1B1R1K1 w - -|h4h6
1662|cD3|a6f6|8/p4k1p/5RpK/6P1/P3r2P/8/8/8 b - -|f7g8 h4h5 e4h4 f6g6 h7g6
1662|mch|d1d4|r5k1/pp3p2/2p4p/2b1p3/N2RP3/1P5P/1PP1QrP1/5RK1 b - -|f2e2 a4c5 e5d4
1663|Mas|d2c3|8/2p3kp/3p4/1Q6/3bb2q/2B5/1PP3PP/5R1K b - -|e4g2 h1g2 h4g4 g2h1 g4e4 f1f3 e4f3
1663|MxvC|c6d6|3r3k/p5bp/3RQ1p1/1p2p3/4P3/5PpP/PPP3P1/2KN2q1 b - -|g7h6 f3f4 h6f4 c1b1 g1d1 d6d1 d8d1
1663|c|e5e7|R4bk1/2q1rp1p/2p3p1/1p6/2bPP3/2P1B1P1/5PBP/3R2K1 w - -|e3h6 e7e8 a8e8
1663|zD1|a5a4|8/8/3p2p1/3Pk2p/pp2Pp1P/5P2/PP2K3/8 w - -|e2d3 a4a3 b2b3
1664|MO|b3d3|6k1/R4Rp1/3bp1N1/6Pn/3B4/3r4/2r2P2/6K1 w - -|f7g7 h5g7 a7g7
1664|c|c2c4|2k4r/ppp3pp/3r1p1n/8/2qnN3/5P1P/PP3PP1/K2RQ2R w - -|e4d6 c7d6 d1c1 d4c2 a1b1 c2e1 c1c4
1664|v|d8d2|7k/6p1/p1p4p/4p1q1/8/1Q2P3/P2r2PP/5RK1 w - -|f1f8 h8h7 b3b1 g5g6 f8h8 h7h8 b1g6
1664|zq1|h6h5|8/5p2/4p1p1/1p2Pk1p/pP1P1P2/P4K1P/8/8 w - -|h3h4 f7f6 e5f6 f5f6 f3e4 f6e7 e4e5
1665|Mac|d7d8|3Rr2k/ppQ1Prpp/8/4B3/6qn/6P1/PPP4P/5RK1 b - -|f7f1 g1f1 g4f3 f1e1 h4g2 e1d2 f3e3 d2d1 e3e1
1665|MvcR|f7g8|3R2bk/1q4rp/5N2/p3p3/2p5/P1P2P2/1P4P1/2K4R w - -|h1h7 g7h7 d8g8
1665|M|h6g7|4q1k1/p5Bp/bpp2pp1/8/3P3Q/2P5/PPB3PP/6K1 b - -|e8e3 h4f2 e3c1 c2d1 c1d1 f2e1 d1e1
1665|d|f3g5|r4rk1/p1Qbqpbp/8/3P2N1/1p1Pnp2/1BP5/PP4PP/RNB1RK2 b - -|d7b5 f1g1 e7c7
1666|2ar|g5g8|5krR/pppq4/3p4/4pr2/6N1/PPP3RP/1P3PP1/7K w - -|h8g8 f8g8 g4f6 g8f7 f6d7
1666|MhC|d8d6|5k1r/p1Q2ppp/1p1rp1q1/1B6/8/P3nb2/2P3PP/R5K1 w - -|c7d6 f8g8 d6b8
1666|Ms|e5f4|2rqr1k1/5pb1/p3p1p1/6P1/b4p2/1NP4Q/P1K1B2R/7R w - -|h3h8 g7h8 h2h8 g8g7 h1h7
1666|M|g1f2|8/3P1p1k/6p1/4Q2p/4pB2/4P3/4bKPP/3q1B2 b - -|d1f1 f2g3 f1e1 g3h3 e2g4
1666|fD7|f4g4|8/p7/2k5/8/6Q1/7P/3rr1P1/6K1 b - -|e2g2 g4g2 d2g2 g1g2 a7a5
1666|kvr|g2h3|6rk/pp3p2/2p5/6q1/4Pp2/1Pb2P1B/P4Q1N/3R1K2 b - -|g5b5 f2e2 g8g1 f1g1 b5e2
1666|va|f6h6|r7/4qkbN/1pp4r/p7/3Pp2Q/8/PP3PRP/2K5 w - -|g2g7 f7g7 h4e7
1667|1|c6d6|8/8/3k2p1/5p1p/p3P2P/P4KP1/8/8 w - -|e4f5 g6f5 f3f4 d6d5 f4f5
1667|Mv|h3f5|6rr/1kp2p2/p1p5/P3Nq2/4N2p/1P2P3/5PP1/5QK1 w - -|e4c5 b7c8 f1a6 c8d8 e5c6 d8e8 a6a8 f5c8 a8c8
1667|Pq1|h5h4|8/8/8/8/1p2KP1p/1P6/k7/8 w - -|f4f5 h4h3 e4f3 h3h2 f3g2 a2b3 f5f6 b3c2 f6f7 b4b3 f7f8q
1667|Ps4|c6c7|8/1KP3k1/8/2B5/6p1/5pb1/1P6/8 b - -|g3c7 b7c7 g4g3 c5d6 f3f2 d6g3 f2f1q
1667|id|c6e7|4k2r/2r1Np2/p2p3p/1p6/q3Q1PP/n7/1PPB2P1/2K1R2R b k -|c7c2 c1d1 c2c4 d1e2 c4e4
1667|ks|h7h6|3r3k/pp1bR1p1/1q4rp/2p2p2/5P2/P1PBQ2P/2P3P1/5R1K w - -|e7d7 d8d7 e3e8
1667|m|g5c1|r1b2rk1/ppp2ppp/2nQ4/7P/2BPp1n1/2P5/PP3PP1/RNq2RK1 w - -|d6f8 g8f8 f1c1
1667|p|d5g2|rnb1kbnr/ppp2ppp/4p3/6N1/5P2/3B4/PPP3qP/RNBQK2R w KQkq -|d3e4 g2h1 e4h1
1667|r3|a8a7|8/rk6/3R3p/2p1p1p1/2K2p2/7P/5PP1/8 w - -|d6d7 b7a6 d7a7 a6a7 c4c5 e5e4 c5d4 e4e3 f2e3 f4f3 g2f3
1667|xfr|f2g3|r4r2/2q2pk1/p1n1ppb1/1p1p3p/3P3P/1NPB1NP1/PPQ5/R3K2R b KQ -|c7g3 e1e2 g3g2 e2e3 g2c2 d3c2 g6c2
1668|MW|e1f2|4r2k/2p3pp/p2p3q/1p1r1P2/6Q1/1P6/1PP2KPP/R4R2 b - -|h6e3
1668|Pq|f3g3|8/8/8/2K5/6p1/6rk/P4P1P/8 w - -|h2g3 h3g2 a2a4 g2f2 a4a5 f2g3 a5a6 g3f2 a6a7 g4g3 a7a8q
1668|c|d4e3|8/5p2/2p3pk/4n2r/2P1Pq2/4Q1RP/P1P2P1K/6R1 b - -|e5g4 h2g2 g4e3
1668|kv|d4f6|2kr1b1r/p1p2ppp/2p1pq2/8/8/1P6/P2RQPPP/1RB3K1 w - -|e2a6 c8b8 d2d8 f6d8 c1e3
1668|p|a2a3|r2qk2r/pp1n1pp1/4pnp1/2pp4/1b1P4/P1NBP2P/1PPBQPP1/R3K2R b KQkq -|b4c3 d2c3 c5c4 d3c4 d5c4
1669|Macs|b2d4|r4k1r/pp3pp1/2p5/3PP3/3B2n1/1P4q1/P1Q2RB1/4R1K1 b - -|h8h1 g1h1 g3h2
1669|Ms|f3e5|1k1r4/p4ppp/Qp2b1q1/2b1N3/4nP2/8/PP2B1PP/R1B2R1K b - -|e4g3 h2g3 g6h6 e2h5 h6h5
1669|M|a2a1q|r7/rp6/2p3R1/3pNkP1/1P1P4/4PK2/8/q6R w - -|g6f6 f5g5 f6g6 g5f5 h1h5
1669|M|b5a4|r7/ppp2k1p/1qn5/3p4/KP6/1P6/P1QP3P/RNB1rB1R b - -|b6b4
1669|s|d5e3|r1bq1rk1/ppp2p1p/2n3pb/8/2BPNp2/1P2nN2/PBP3PP/R2QR1K1 w - -|e1e3 f4e3 d4d5 h6g7 b2g7 g8g7 d5c6 d8d1 a1d1
1670|MdO|f7f8q|5Q2/6pp/p7/5P2/1P3BP1/5k1P/P7/3r1bK1 b - -|f1g2 g1h2 d1h1
1670|Mvacs|d7f7|5rk1/2q2rp1/bp2Q2p/p7/2PP1p2/PP3P2/7P/3R2RK w - -|g1g7 g8g7 d1g1 g7h7 e6g6 h7h8 g6h6 f7h7 h6f8
1670|M|d7e6|4r3/2r2b1p/p1P1kpp1/N2p1N2/1P1p1PP1/5P2/3K3P/R7 w - -|a1e1
1670|ev|a8c8|2rq1k1r/pQ4pp/2p2n2/8/6P1/6B1/PPP2P1P/4R1K1 w - -|g3d6 d8d6 b7c8 f8f7 c8h8
1670|gdfr|f3f6|r3r1k1/6b1/3ppqp1/6QP/1p2P3/pPP5/P1R5/1K4R1 w - -|g5f6 g7f6 g1g6 g8h7 g6f6
1670|g|e2e3|4q1k1/pp1b3p/2p3p1/3p4/3P1n2/2NBQ3/PP3PPP/6K1 b - -|e8e3 f2e3 f4d3
1670|q1|g4f4|8/8/6p1/2p5/3kPK1P/6P1/8/8 b - -|c5c4 f4f3 d4d3 g3g4 c4c3
1670|v|g5e3|6k1/pp1b1qp1/4pr1r/3pR3/3P4/P1P1QBP1/1P4KP/4R3 b - -|f6f3 e3f3 h6h2 g2h2 f7f3
1671|1|b5b4|8/6p1/5p2/p1k5/1p3K2/2P3P1/PP6/8 w - -|c3b4 c5b4 f4f5
1671|M3|f1g1|3r2k1/1R6/4p2p/P3r3/1P6/5p1P/2R2P2/6K1 b - -|e5g5 g1h1 d8d1 h1h2 g5g2
1671|MP|f7d6|4r3/1p1q2kp/p2N4/8/5Q2/PB4P1/3p1P1P/3R1K2 b - -|d7h3 f1g1 e8e1 d1e1 d2e1q
1671|Ms|c5d6|5bk1/p1p5/1p1P2r1/3Pp2p/PP2Qp1q/B4PrP/3RR1P1/7K b - -|g3h3 g2h3 h4h3 e2h2 h3f1
1671|Pq1|b6b5|8/6p1/7p/pp5P/k2KP1P1/3P4/8/8 w - -|e4e5 b5b4 e5e6 b4b3 e6e7 b3b2 e7e8q
1671|aPs|b6b7|5rk1/1P4p1/5p2/8/3Q2Rp/P6P/4p1PK/4q3 b - -|e1g3 g4g3 h4g3 h2g3 e2e1q
1671|eq|c8c7|r5k1/2r2p2/p3p1pQ/1p1p4/4q3/5R2/P4PPP/5RK1 w - -|f3h3 e4d4 h6h7 g8f8 h7h8 d4h8 h3h8 f8g7 h8a8
1672|1|d3c3|8/1p6/8/p2p4/P1PP4/2k5/5Kp1/8 w - -|c4d5 g2g1q f2g1 b7b5 d5d6 b5b4 d6d7
1672|Mkcs|f4h6|2r1r1k1/p4p1p/1p3BpQ/2b5/8/3R4/PPP1qPPP/5RK1 b - -|e2f2 f1f2 e8e1
1672|P|c2c5|8/4kp2/P1R5/1Br1p1K1/3b1pP1/8/8/8 w - -|a6a7 c5c6 a7a8q
1672|kcr|e1d1|r1b1r1k1/pppp1ppp/8/8/2Ppq3/NP6/P4PPP/R1QK1B1R b - -|e4e1 d1c2 e1c3 c2b1 e8e1 a3c2 e1c1
1672|kf|d4e5|rn1qk1nr/pp3ppp/2pb4/4Bb2/QPP5/5N2/P2PPPPP/RN2KB1R b KQkq -|d6e5 f3e5 d8d4 b1c3 d4e5
1672|q4|f4g5|8/6Bk/p2K3P/5pP1/2p1b3/P7/8/8 b - -|f5f4 g7d4 f4f3 d6e5 c4c3 d4c3 f3f2
1673|Macs|f8f6|r5k1/1b1q2b1/p1np1rQ1/1p4N1/3P1p2/2P5/PP3PP1/R3K2R w KQ -|h1h8 g8h8 g6h7
1673|Mds|h6f5|5r1k/6pp/1q1P4/2p2n1P/p1B2N2/P3P1B1/5PK1/7R w - -|f4g6 h7g6 h5g6 f5h6 h1h6 g7h6 g3e5 f8f6 e5f6
1673|h|b3b2|6k1/5p2/2Bp2pp/3P4/3RnPP1/3R3P/1r4K1/7r w - -|g2h1 e4f2 h1g1 f2d3 d4d3
1673|z1|g7f6|8/8/4kp1p/3p4/3P2PP/5K2/8/8 w - -|f3f4 e6d7 f4f5 d7e7 f5g6
1674|1|a3a4|8/8/8/p3pp1p/P1P1k2P/4P3/5K2/8 b - -|f5f4 e3f4 e5f4 c4c5 e4d5 c5c6 d5c6 f2f3 c6c5 f3f4 c5b4 f4e3 b4a4
1674|D5|b7c5|8/3n2p1/p4k1p/P1N5/3K4/3P1P2/8/8 b - -|d7c5 d4c5 h6h5
1674|MdA|h2h4|8/1Q3p2/pp1p1k2/4pPR1/2q1n2P/2P5/P1P1nPP1/R6K b - -|e4f2 h1h2 c4h4
1674|Md|c8d8|3r2k1/1p2ppb1/5qp1/p4r2/P1PN4/1P5Q/6P1/1K1R3R w - -|h3h7 g8f8 d4e6 f7e6 d1d8 f8f7 h7g8
1674|im|g7g1|2b3rk/p1b2p1p/1p3p1N/2pp3Q/3PqP1N/2P1P2P/PP5K/4R1r1 w - -|h6f7 h8g7 e1g1 g7f8 g1g8
1674|qD|a7a8q|Q6r/1K3pk1/6p1/8/8/7p/1R6/8 b - -|h8a8 b7a8 g6g5 b2h2 g5g4
1674||b7g2|q4rk1/2p2ppp/1p6/4Q3/1PP5/4P3/4BPbP/r1B2RK1 w - -|c1b2 a1f1 e2f1 f7f6 e5e6 g8h8 f1g2
1675|4|d4e4|8/3b1Bp1/8/p2P4/1p2kp1P/8/PP1K4/8 w - -|f7e6 d7b5 d5d6
1675|Mcs|b3b2|5rk1/1R3ppp/1n6/3B1Q2/6PP/8/1r3P1K/4q3 w - -|f5f7 f8f7 b7b8 b6c8 b8c8 e1e8 c8e8
1675|Md|d5a8|Q6k/6p1/b6q/p7/8/PP2P3/5RPb/R6K b - -|h2b8 h1g1 h6h2
1675|Md|f4e3|r4rk1/1R5p/p4p2/q2p4/2pPN3/b3p3/P1Q2PPP/6K1 w - -|e4f6 f8f6 c2h7 g8f8 h7h8
1675|M|a4a3|r1r3k1/5p1p/2P5/4Bp2/4p3/p6P/5P1K/2R5 w - -|c1g1 g8f8 e5d6 f8e8 g1g8
1675|M|g1g2|k6r/Pp5q/3p4/3P1pP1/3p1Rp1/3Q2P1/1P2N1K1/2R1B3 b - -|h7h1 g2f2 h8h2
1675|c|f2f4|rn2k2r/1bp2pp1/p2p1q2/1p1Pp1N1/1bP1PP2/1PNBQ1Pp/P6P/2R2RK1 b kq -|b4c5 e3c5 d6c5
1675|d4|c4f1|1k6/6p1/PK4P1/2p5/1p1bP3/1P6/1P3p2/5B2 b - -|c5c4 b6b5 c4c3 b2c3 b4c3 b5c4 c3c2
1675|fqD|a1d1|8/8/8/1pK5/pP6/2PN3k/8/3r4 w - -|d3f2 h3g3 f2d1 a4a3 d1e3 a3a2 e3c2
1675|gaf|e3e4|2r3k1/R4pp1/5b1p/8/3PP3/P6P/2r2BP1/1R4K1 b - -|c2f2 g1f2 f6d4 f2e2 d4a7
1675|q1|f4g4|8/8/8/8/6k1/7p/P4Kp1/8 w - -|a2a4 g4f4 a4a5 f4e4 a5a6 e4d5 a6a7
1675|q|f6g6|3k4/p2P4/6rp/4pp2/B7/1P4rP/P5P1/3R3K w - -|d1c1 d8e7 c1c8 g6d6 c8e8
1676|M2|d2f3|7r/p4pk1/8/3p4/P2b2P1/4rN2/6P1/2RR2K1 b - -|e3e1
1676|M6|a7e3|8/7p/4pppk/8/5P1K/1P2Q1P1/P5qP/8 b - -|g2h2 h4g4 h2h5
1676|M|a1h1|rn2k1nr/pp3ppp/2p5/4p3/4P1Q1/3P3P/P2BKPP1/7q w kq -|g4c8 e8e7 d2b4 c6c5 b4c5 e7f6 c8f5
1676|g|c4c7|3qr1k1/1br3b1/p4nQ1/1p1pp1B1/8/1BP4P/PP3PP1/R3R1K1 w - -|g5f6 d8f6 g6e8
1676|v|f4b8|1B2r1k1/1p3qpn/pP5p/P2p4/1Q6/3P1NPP/6K1/2R5 b - -|e8e2 g2g1 f7f3 c1c8 h7f8 c8f8 f3f8 b4f8 g8f8
1677|7|c1c3|8/R4Rpk/1p5p/8/P7/2q1p2P/6PK/8 w - -|f7g7 c3g7 a7g7 h7g7 h2g3 e3e2 g3f2
1677|MC|a7c5|3r1bk1/1p5p/4p1p1/1NB1p3/2B1P3/5P2/PPP3PP/2K5 b - -|f8h6 f3f4 h6f4 c5e3 f4e3 c1b1 d8d1
1677|Ms|f6d7|r2qb1r1/1p1nbp1k/4p1pp/p3B3/1pP1P2N/3P3P/P3BQP1/3R1RK1 w - -|f2f7 e8f7 f1f7 g8g7 f7g7 h7h8 h4g6
1677|Pq1|d6d7|8/3K4/1kp5/6p1/P5P1/7P/8/8 b - -|c6c5 a4a5 b6a5 h3h4 g5h4 g4g5 h4h3 g5g6 h3h2 g6g7 h2h1q
1677|d|e8e5|1n3k1r/rbpp1P2/1p4pn/p2pq1NQ/2P4B/8/PP1K1PPP/R6R w - -|g5h7 h8h7 h5e5
1677|fh|g4f6|3r1n2/pp1q2kp/2p2N2/6n1/3P4/5NP1/PP1Q1P2/K3R3 b - -|g5f3 f6d7 f3d2
1677|h|c4f7|r3kb1r/pp1n1Bpp/2p5/4p2q/3pP2N/3P3b/PPPQ1PPP/R1B2RK1 b kq -|e8f7 g2h3 h5h4
1677|p|f8f6|6k1/p3r2p/qpbNprp1/2p5/2Pn2B1/1P1P4/6PP/1R1QR2K w - -|b1a1 a6a1 d1a1
1677|q1|g3f4|8/8/p7/4k1p1/2K2P2/7P/P7/8 b - -|e5f4 c4b4 f4g3 b4a5 g3h3 a2a4 g5g4 a5a6 g4g3
1678|M2asO|d6e6|r6r/ppp2pk1/4q1p1/3pPnQ1/5P1B/2P4R/PPb3PP/R5K1 w - -|g5f6 g7g8 f6h8 g8h8 h4f6 h8g8 h3h8
1678|Mfs|f8f7|2b3k1/4Qr1p/p5pP/1p1pP3/3P1p2/4q3/PP4RK/8 w - -|e7e8 f7f8 g2g6 h7g6 e8g6 g8h8 g6g7
1678|Mf|b6a6|2k3rr/1pp2b2/q1N5/5p2/8/P5Pp/2Q4K/R5R1 w - -|c2f5 f7e6 f5e6
1678|Mr|b2a3|6k1/5pp1/7p/p2p4/q1p1p3/PrP1P1P1/2Q2PP1/KR1R4 b - -|b3a3 a1b2 a3a2 b2c1 a2c2
1678|P|g6g5|8/1P3p2/R7/P2n2k1/8/8/1r6/5K2 w - -|a6b6 d5b6 b7b8q
1678|i|d8f7|r4r1k/1ppq1npp/p2p1p2/5n2/2B2PQ1/8/PPP3PP/R1B1R1K1 w - -|c4e6 d7e8 g4f5
1678|z1|e5f6|8/8/5k2/5p1p/7P/5KP1/8/8 w - -|f3f4 f6e6 f4g5 e6e5 g5h5 e5f6 h5h6 f5f4 g3f4
1678||f3f4|r5k1/p1p3pp/2pqp3/3n4/4PPPb/2P4P/PP4K1/R1BQ3R b - -|d5f4 c1f4 d6f4 d1f3 f4d2 g2g1 a8f8 h1h2 d2h2 g1h2 f8f3
1679|D|e7d8|3k4/1p6/4Qp1p/3K2p1/3PP3/1P4P1/1r4q1/8 w - -|d5d6 g2g3 e4e5 g3e5 d4e5 b2d2 d6c5
1679|M7|f8f6|8/1ppk2p1/4Rr1p/1p1pRP2/3P2Pq/P1P4P/1P6/1K6 w - -|e5d5 d7c8 e6e8
1679|Mdrs|g7d4|r1b2r2/1p3p1k/4p2P/8/3b4/1PqP1P2/Pp4Q1/1K4RR w - -|g2g7 d4g7 h6g7 h7g8 h1h8
1679|M|d6f6|R1Q5/4b1k1/1r3qp1/p3p2p/P2pp2P/3P2P1/4PPK1/8 w - -|c8h8 g7f7 h8g8
1679|f|c6e7|4rqk1/1b1rn3/pQ4p1/1p1p1p1p/5P2/P4BB1/R5PP/5R1K w - -|b6e6 f8f7 e6d7
1679|s5|c5a4|8/5p2/6pp/6P1/n2k4/1p3K2/1N6/8 w - -|g5h6 a4b2 h6h7
1680|M6|h3h4|6Q1/8/8/7P/5k1K/2q5/8/8 b - -|c3e1 h4h3 e1h1
1680|Md|d5e5|8/1p2Q2p/p2p2pk/4q3/5R2/7P/P5PK/2r5 w - -|e7f8 h6g5 h3h4 g5h5 g2g4 h5h4 f8h6 e5h5 g4h5
1680|Mx|d2d3|1krr4/pp6/7p/4Ppp1/8/Q2R1q2/PP3P1P/1K1R4 b - -|f3d1 d3d1 d8d1
1680|M|a1a6|1k3r2/3pb3/RB4pp/1q2p3/2N1P3/2P4N/4Q1PP/6K1 b - -|b5b1 e2f1 f8f1
1680|M|d3d4|rn3q2/2pbn1b1/p3p3/1pPpP1Q1/3k4/8/PP4P1/2K1R3 w - -|g5e3 d4c4 e3c3
1680|M|d8d7|8/R2rkpBb/2pp2p1/1p2p1P1/1P2Pn1P/1BKPq3/1PP5/8 w - -|g7f6 e7f8 a7a8 d7d8 a8d8
1680|P|e4f5|8/1kP1b3/4N3/3P1Kp1/7p/8/8/8 b - -|h4h3 d5d6 e7d6 e6g5 h3h2 g5e4 h2h1q e4d6 b7c7
1680|fPs|a8c8|2r1r1k1/p4p1p/3P1q2/2Q3p1/8/6P1/P4PBP/1R4K1 w - -|d6d7 e8e1 b1e1 c8c5 e1e8 g8g7 d7d8q f6d8 e8d8 c5c1 g2f1
1680|f|f6d7|r1b2r1k/pp1N1pb1/1qnR2pp/8/8/2N2Q2/PPP2PPP/2K2B1R b - -|c8d7 d6d7 c6e5 d7b7 e5f3 b7b6 a7b6
1680|q1|h4g5|8/8/4k3/2K3Pp/4P3/8/8/8 b - -|h5h4 g5g6 h4h3 e4e5 h3h2 g6g7 e6f7 e5e6 f7g7 e6e7 g7f7
1680||d4c5|4B3/4R3/1P6/2k2p2/P5b1/7p/2K5/3r4 w - -|b6b7 d1d8 e7c7 c5b6 c7c8 b6b7 c8d8
1681|1|e4e5|8/5p2/2k1p1p1/2p1P2p/2P2PPP/3K4/8/8 b - -|h5g4 d3e2 c6b6 e2f2 b6a5 f2g3 a5b4 g3g4 b4c4
1681|ML|c3b5|r3k2r/pp1n1ppp/3bpn2/1Np5/3P3q/P2BKP2/1PPBN3/R2Q1R2 b kq -|f6d5
1681|ML|d2e1|2B5/p5R1/5p1k/4p3/1P1pPn1N/3b4/2r2P2/4K1R1 b - -|c2e2 e1d1 d3c2 d1c1 f4d3
1681|McE|f7f6|r2q1rnk/p2n2pp/3bpp2/1p1pN1PQ/2pP1P2/2P1P3/PP1N3P/R1B2RK1 w - -|e5g6
1681|PD4|c7d6|8/8/3B4/8/k7/P1pK3p/8/8 b - -|a4b3 d6e5 c3c2 d3d2 h3h2 e5h2 b3b2 h2e5 b2b1 d2e2 c2c1q
1682|1|f6f5|8/8/1p2k3/1p1p1pp1/2pP1PP1/P1P1K3/1P6/8 w - -|f4g5 f5g4 e3f4
1682|M2rO|h7g6|5r1k/2b5/p1n1pPqN/3pP1p1/P2P4/B1P4R/6P1/6K1 w - -|h6f7 h8g8 h3h8 g8f7 h8f8
1682|MaC|a1f1|5r2/4k1p1/2p1pr2/p3p2Q/1b2P3/3P3R/1PP1N1PP/5R1K b - -|f6f1 e2g1 f1g1 h1g1 b4c5 d3d4 c5d4 h3e3 d4e3 g1h1 f8f1
1682|Ms|f8f7|6k1/pp2Qr1p/5ppP/4p3/3pP3/3P2R1/1q4PK/4r3 w - -|e7e8 f7f8 g3g6 h7g6 e8g6 g8h8 g6g7
1682|M|a3a2|8/6pk/6np/7P/8/3Q2PK/pq6/8 w - -|h5g6 h7h8 d3d8
1682|P5|c2b3|8/6P1/p2P1n2/5p2/1P6/Pkp5/6PK/8 w - -|d6d7 c3c2 d7d8q c2c1q d8f6
1682|pD5|d5d6|8/5k1N/3K2p1/8/6P1/5n1P/8/8 b - -|f7g7 h3h4 g7h7 h4h5 g6g5
1682|vcf|d6d4|6k1/5p2/1pn4p/2b3p1/P1Bq1p2/5P1P/1PP1QPK1/8 w - -|e2e8 g8h7 e8f7 d4g7 c4d3 h7h8 f7e8
1682||h8g8|r3k1r1/pp1n1p1p/2p1pPq1/3p4/3P1Q2/4B3/P6P/R4R1K w q -|f1g1 g6e4 f4e4 g8g1 a1g1 d5e4 g1g8 d7f8 e3h6 e8d7 g8f8 a8f8 h6f8
1683|2|c3e4|5rk1/2pbppbp/3p2p1/q7/1n1PN3/4BN1P/1PP1BPP1/2Q1K2R b K -|b4d3 e1d1 d3c1
1683|cD|f3f4|1k1r2nr/1p2bppp/4q1b1/pB6/P2p1QP1/3PB2P/1PN2P2/2R1K2R b K -|e7d6 c2d4 d6f4 d4e6 f4e3 f2e3 f7e6
1683|zq1|f2e3|8/8/8/pp1p2k1/2pP2p1/P1P1K1P1/1P6/8 b - -|g5f5 e3d2 f5e4 a3a4 b5a4 d2e2 a4a3 b2a3 a5a4 e2d2 e4f3
1683||d5f6|5r2/p1r2pkp/1p1bpn2/6B1/4B3/7P/5PP1/R2R2K1 w - -|g5f6 g7f6 d1d6 f6e5 d6c6 c7c6 e4c6
1684|Mcs|b3c4|3r2k1/4bpp1/R3p1np/1N2P3/2Q1PP2/3r2PK/1P5P/8 b - -|g6f4 h3g4 h6h5 g4f4 g7g5
1684|afh|f8g7|2kr3r/1p2qpbp/p2p4/5Rp1/2n1P3/8/PPP1Q1PP/5RK1 w - -|e2c4 e7c7 c4c7 c8c7 f5f7 d8d7 f7d7 c7d7 f1f7 d7c6 f7g7
1684|fD|d3c3|6k1/5p1p/q5p1/8/5P2/2r1BP2/P4K1P/R2R4 w - -|d1d8 g8g7 e3d4 g7h6 d4c3 a6b6 d8d4 b6c5 a1c1
1684|h|d3d4|r6r/1p1k1p2/2ppb3/2b2Np1/p1NPP3/PnP3PP/1P4BK/3R1R2 b - -|e6c4 d4c5 c4f1
1684|vPr|h6h7|8/1p5Q/1P6/p1kb4/P3p2p/3p4/3Kp1PP/8 b - -|e4e3 d2e1 d3d2 e1e2 d5c4 e2e3 d2d1q h7c7 c5b4
1685|MU|d6e5|r6r/pR4pb/2p1P2p/1pk1b3/nR1NP3/2P3P1/P2N3K/8 w - -|d2b3 c5d6 b7d7
1685|MasL|f5e3|5rk1/5pb1/3Np2p/2P1P2P/p2P4/r3n2q/2Q3R1/4BRK1 w - -|g2g7 g8g7 f1f7 f8f7 c2g6 g7h8 d6f7
1685|Ma|f7e8|4Br1k/2R5/p7/1p2p2p/1P2P1p1/3q3P/PQ4PN/5R1K b - -|f8f1 h2f1 d3f1 h1h2 g4g3 h2g3 f1f4
1685|MfrR|g3e2|4rk2/p1p4R/8/4r1p1/2B1N3/bPP2K2/P3n3/8 w - -|h7f7 f8g8 e4f6 g8h8 f7h7
1685|MvU|d2f4|3r2k1/2q2ppp/p7/1p6/2b2B1Q/P1K5/1PP5/3RR3 b - -|c7a5 b2b4 a5a3
1685|gvs|d4e2|6k1/5ppp/4p3/8/2q5/2p1P3/2Q1NPPP/r1B3K1 b - -|c4e2 c2e2 a1c1 e2f1 c1f1 g1f1 c3c2
1685|q1|c5b6|2k5/4K3/pPp5/P7/8/8/8/8 b - -|c6c5 e7d6 c5c4 d6c5 c4c3 c5b4 c3c2
1685|zq1|g6g5|8/p7/1p5p/1Pp1k1p1/2P1p1PP/P3K3/8/8 w - -|h4h5 e5f6 e3e4
1685||g8h8|2r2r1k/1p3pbp/pq2p3/3nP3/3PN3/P2Q3P/1P3RP1/R5K1 w - -|e4g5 f7f5 e5f6 d5f6 f2f6 b6d4 d3d4
1686|D|g6f6|6bk/6p1/5Q1p/4K3/P7/7P/8/8 b - -|g7f6 e5f6 h8h7 a4a5 g8c4
1686|M2R|d3b2|1r3rk1/7p/6pR/3N1bP1/2Bn1P2/Pp6/1n1K4/5R2 w - -|d5f6 g8h8 h6h7
1686|ML|f1g2|3r4/p2k1ppp/4p3/1NQ1B3/4b3/1P6/PKP3qP/7n w - -|c5d6 d7e8 b5c7
1686|MU|d8e8|r1b1qb1r/pppkpQpp/2n5/5p2/2B1p3/3P4/PPP2PPP/RNB1K2R w KQ -|f7d5
1686|MasH|h8g7|2r2r2/5qk1/4pNpp/pp2P3/2pp1P2/3P1R1Q/PPP4P/6K1 w - -|h3h6 g7h6 f3h3 h6g7 h3h7
1686|Ms|c6e6|5r1k/4Np1p/p3r1p1/3pP1Q1/1p5B/7P/P1q3PK/8 w - -|g5f6 e6f6 h4f6
1686|Ps|f4g5|rn2kr2/pp3pQ1/2p1p2P/3p2q1/6P1/1N3n2/PPP5/1K1R3R w q -|g7f8 e8f8 h6h7 b8d7 h7h8q
1686|d|g6f6|6r1/5p1k/p2qpr1p/1p1p1n2/3P1Q2/5RPR/PP2N2P/6K1 w - -|f4d6 f5d6 f3f6
1686|gd|b6a5|2r2rk1/pp1bbppp/4pn2/q7/2BB4/1P2PN2/P4PPP/2RQ1RK1 w - -|d4f6 e7f6 d1d7
1686|i|b2b7|3Q4/1q3k1p/5pp1/5b2/3B4/5PKP/6P1/8 w - -|d8f6 f7e8 f6h8 e8d7 h8h7
1686|x3|f5g5|8/8/3pkr2/2p3R1/2P1KpP1/7P/8/8 b - -|f4f3 g5f5 f3f2 f5f2 f6f2
1687|2a|c1g5|r1b1kb1Q/ppppq3/5np1/6B1/4p3/3P4/PPP1KPPP/RN5R b q -|e4d3 e2d3 e7e4 d3d2 e4d5
1687|P1|a4b5|8/8/p1p4p/1Pp3kP/2P3P1/1P3K2/8/8 b - -|c6b5 b3b4 c5b4 c4c5 b4b3 c5c6 b3b2 c6c7 b2b1q
1687|gpd|f6g4|r3k2r/p2q1ppp/4b3/1pbpQ1N1/3n2n1/1B6/PPP2PPP/RNB1R1K1 w kq -|e5g7 e8c8 g5e6 f7e6 g7g4
1687|vdfr|a1e1|2k3r1/pbp5/1p2p2p/8/2Pp4/P2BbN2/1P2K1P1/4RR2 b - -|g8g2 e2d1 b7f3 f1f3 g2d2 d1c1 d2d3 c1c2 d3d2
1687||d1d8|3Rqrk1/6p1/2p1p2p/ppb5/4Q3/1P5P/P3R1PB/7K b - -|f8f1 h2g1 f1g1 h1h2 e8d8 e4e6 g8h8 e6e8 d8e8 e2e8 h8h7
1687||g3g2|8/1p6/p2R1nk1/2pP4/2P1r2p/PP3K2/4N1p1/8 w - -|d6f6 g6f6 f3e4 h4h3 e4f3 g2g1b e2g1 h3h2 f3g2 h2g1q g2g1
1688|D3|g4h3|8/5Pk1/8/1r6/8/7K/1p6/1R6 b - -|g7f7 h3g3 f7e6 g3f4 e6d5 f4e3 d5c4 e3d2 c4b3
1688|MvC|e1e5|r4rk1/2p2qp1/p6p/1p1NR3/3n4/2Q5/PPP3PP/R4BK1 b - -|f7f2 g1h1 f2f1 a1f1 f8f1
1688|M|f5g4|r1b2r2/pp6/2p5/b6R/4NPk1/3B2P1/5P2/2K5 w - -|d3e2
1688|e|a2a3|r3k2r/2p3pp/p4n2/1p1Ppp2/1q6/PB2B1Pb/1P3K1P/RN1Q2R1 b kq -|f6e4 f2e2 h3g4 e2f1 g4d1 a3b4 d1b3
1688|f|f4f2|5bk1/7p/3p2p1/R2p1b2/3P2r1/2P1K3/5Q2/8 b - -|f8h6 e3e2 g4e4 e2d1 f5g4 d1c2 e4e2 f2e2 g4e2
1688|kr|f1g1|8/pp1nk3/1bpp1p2/4p3/1PP1P3/P2PBN1q/4QPr1/2K3R1 b - -|b6e3 e2e3 g2g1 f3g1 h3f1
1689|MasA|f7e5|r3r2k/1p1qN1pp/p2p1p2/4nP2/7Q/4R3/PPP3PP/4R1K1 w - -|h4h7 h8h7 e3h3
1689|P1|e5e4|8/8/1p3pp1/p1k5/2P1p1PP/2K5/8/8 w - -|h4h5 g6h5 g4h5 a5a4 h5h6 e4e3 h6h7 e3e2 c3d2 e2e1q d2e1 a4a3 h7h8q
1689|cr|e4f3|7r/p3N1k1/1p2b1n1/4p2q/2P5/PP2BQp1/4K1P1/R4R2 b - -|e6g4 f1h1 g4f3 g2f3 h5h1 a1h1 h8h1
1689|gc|b8d7|r4rk1/pp1n1ppp/2pb3Q/3pq3/N7/1B3PR1/PPP4P/R1B2b1K w - -|c1f4 e5f6 h6f6 d7f6 f4d6
1689|m|f3e5|r2q1rk1/pb2nppp/1p1p4/4N2n/2P1P3/2NB4/PP2QPPP/3RR1K1 b - -|h5f4 e2g4 d6e5
1689|var|f3d4|3k3r/1p1Ppp2/1r1pq1p1/p6p/3N1P2/P1P5/2Q3PP/1NK2B1R b - -|e6e1 c2d1 b6b1 c1b1 e1d1
1690|4|g1g2|8/5b2/1p1k2p1/pP1p1p1p/P2P1P1P/6PB/6K1/8 b - -|f7e8 g2f3 e8b5
1690|Mks|d4c5|2b1k1nr/p3ppbp/1qpp4/2P3PR/4PB2/2N2P2/1rPQN3/2KR1B2 b k -|b2b1 c3b1 b6b2
1690|M|h8h7|r3r3/1pp3pk/3qn3/p5R1/6Q1/4P2P/1B3PP1/7K w - -|g5g7 e6g7 g4g7
1690|zD3|h3h4|8/8/8/7k/5R1r/3p1P2/3K4/8 w - -|f4h4 h5h4 d2d3 h4g5 d3e4 g5f6 e4f4
1691|M|c7f4|N6r/p2bkB1p/1p6/8/4PQn1/6q1/PP4P1/R1B2K1R b - -|d7b5 f7c4 b5c4 f1g1 g3e1 f4f1 e1f1
1691|M|g5e6|8/p5Rp/4n3/4pk2/2K5/8/3r4/6R1 w - -|g7f7 f5e4 g1e1 d2e2 e1e2
1691|ie|d2e2|3r2k1/p4pp1/1p6/2p5/2P2NQ1/q4PP1/P3K3/R6R b - -|a3b2 e2f1 b2a1 f1f2 a1h1
1691|vd|b2b4|r4rk1/b4ppp/2pp1q2/1p2p3/1P2Pn2/P2P1N1P/R3NPP1/3Q1RK1 b - -|f4h3 g2h3 f6f3
1691|v|a1a7|4r2k/RQ4pp/8/5p2/3q4/1P5P/5PP1/6K1 b - -|e8e1 g1h2 d4f4 g2g3 f4f2 b7g2 f2a7
1691|z1|b6b5|8/5p2/5p2/1k1K1P2/8/8/8/8 w - -|d5d6 b5c4 d6e7 c4d4 e7f7 d4e5 f7g6 e5e4 g6f6
1692|5|b4a4|7n/7P/8/1p6/k1p1N3/P7/1K6/8 w - -|e4c5 a4a5 b2c3
1692|Mc|d4f5|2r2rk1/7R/p2p1pp1/2n2N2/1p2P1P1/8/qPP1QP2/2K4R b - -|c5b3 c1d1 a2a1
1692|Pq4|e5e6|8/8/4K1k1/1p4P1/8/p7/8/B7 b - -|b5b4 a1d4 b4b3 d4c5 b3b2 c5a3 b2b1q
1692|cP|f5f6|8/p2k4/2b2P2/2p1R3/2P1P3/1B5P/Pr1p2PK/8 b - -|b2b3 a2b3 d2d1q f6f7 d1d6
1692|d|c3d4|r3kbnr/1bqp1ppp/p1n1p3/1p6/3PP3/P4N2/BP2QPPP/RNB1K2R b KQkq -|c6d4 f3d4 c7c1
1693|3|e8e3|8/2p5/p7/6k1/5p2/2PRrKp1/PP6/8 w - -|d3e3 f4e3 f3g3
1693|Mr|g2h1|2kr4/ppp2p2/5Q2/2p1p3/2B1P1qp/3P4/PPP2P2/2R2R1K b - -|g4h3 h1g1 d8g8 f6g5 g8g5
1693|M|h8h7|5r2/p6k/1p5p/4B3/4nPR1/6P1/PPP1q2P/3R2K1 w - -|d1d7 f8f7 d7f7
1693|Pq1|g5f4|8/8/8/2p5/1k3KP1/8/8/8 b - -|c5c4 g4g5 c4c3 f4e3 b4b3 g5g6 c3c2 e3d2 b3b2 g6g7 c2c1q
1693|fh|d8b6|5rk1/1p1r2pp/pq2p3/2N1Qp2/1P1n1P2/P2P2P1/6P1/2RR2K1 w - -|c5d7 d4f3 g1h1 f3e5 d7b6
1693|gcfr|d8f8|2r2q2/4b2k/bp3p2/p2p3p/Pn1Pn3/1B3N2/5PPP/RQ2R1K1 w - -|b3d5 b4d5 b1e4 h7g7 e4d5
1693||d5b5|k7/P1p4r/1pN1p2p/1r2P1pP/3PKpP1/5P2/8/3R4 w - -|d4d5 b5d5 d1d5 e6d5 e4d5 a8b7 e5e6 h7h8 e6e7
1694|1|g3f3|2k5/5p2/5P2/6P1/2p5/5K2/8/8 b - -|c8d7 f3e3 d7e6 e3e4 c4c3 e4d3 e6f5 d3c3 f5g5 c3d3 g5f6
1694|M|e2f2|4r3/5k1p/3Q4/2p3P1/7P/3R1P1N/5K2/1q6 b - -|b1e1 f2g2 e8e2 h3f2 e1f2 g2h3 f2g2
1694|as|e7c6|2rq1rk1/1p3ppp/2n1p3/p1bpQ3/1n3B2/3BPN2/PPP2PPP/R4RK1 w - -|d3h7 g8h7 e5h5 h7g8 f3g5
1694|hD|f6g5|8/8/7p/3bp1k1/8/2N1K3/7P/8 w - -|c3d5 g5g4 e3f2
1694|meDs|g2e4|8/p3kp2/2p2p1p/3q1r2/4Q3/2P3P1/PP5P/4R2K b - -|f5e5 e4d5 e5e1 h1g2 c6d5
1694|zD1|d6e7|8/4k3/6p1/3P3p/4K2P/8/8/8 w - -|e4e5 e7d7 e5f6 d7d6 f6g6 d6d5 g6h5 d5e6 h5g6 e6e7 g6g7
1695|M2|h8h7|r3q3/pp1n2pk/2p1b1Np/8/3P3b/7P/PPQ3PB/5RK1 w - -|g6f8 h7h8 c2h7
1695|Mas|f8f4|r1bq2k1/pp2b1p1/2n1p1P1/3pP3/5r2/2P5/PP3PP1/R2QK2R w KQ -|h1h8 g8h8 d1h5 h8g8 h5h7 g8f8 h7h8
1695|MsE|d4f3|r1b2rk1/ppp2pp1/3p3p/2b5/2B1P1nq/P4N2/1P3PPP/RNBQR1K1 b - -|h4f2 g1h1 f2g1 f3g1 g4f2
1695|dD3|f6g5|8/5p2/4p3/6kp/P1K5/1R3Pr1/8/8 w - -|f3f4 g5g4 b3g3 g4g3 a4a5
1695|m|g7f6|r4rk1/p3bp1p/1qp2p2/4B3/3p4/P7/1PP1Q1PP/R4RK1 w - -|e2g4 g8h8 f1f6
1696|4|g5f4|5k2/5P2/4P1Kp/p7/5b2/p7/B7/8 w - -|e6e7 f8e7 g6g7
1696|5|g5e6|8/8/1k2N3/2p1P3/1p2K1P1/pP6/P1n5/8 b - -|c5c4 b3c4 b4b3
1696|M|c8h8|r6r/1p2kp1Q/4p1p1/pB1pb3/3N4/P1P3q1/1P6/5R1K w - -|f1f7 e7d6 f7d7 d6c5 b2b4 a5b4 a3b4 c5b6 d7b7
1696|p|d7f6|r2b1rk1/ppp3pp/3p1n2/3Np3/1P2Q3/3P4/P1P2P1q/R1B1KR2 w Q -|d5f6 d8f6 f1h1 h2h1 e4h1
1697|6|a5a4|8/2Q3pk/2P2p1p/8/p7/6PP/5PK1/2q5 w - -|c7d7 c1c4 c6c7
1697|6|h8d4|8/1ppkq2p/6p1/PP6/3Q4/7P/5P1K/8 b - -|e7d6 d4d6 d7d6 a5a6 b7a6 b5a6 d6c6 a6a7 c6b7 a7a8q b7a8
1697|MasO|d5e6|r1b4k/pp4bp/4B1p1/4pr2/8/1Q2PpPq/PP1B1P1P/2R3RK b - -|h3h2 h1h2 f5h5 e6h3 h5h3
1697|Mkh|f3g4|4r2k/p1R5/3p3p/8/3b1PQ1/q3N1Pp/P6P/5RK1 b - -|a3e3 g1h1 e3e4 g4f3 e4f3 f1f3 e8e1 f3f1 e1f1
1697|MsB|e5f6|2kr3r/p3bppp/2p1pB2/qp3b2/3P3Q/1BP5/PP1N1PPP/2KR3R b - -|a5c3 b2c3 e7a3
1697|Ms|c5f2|6rk/p4Q1p/1p3ppB/8/1nP5/8/P4qPP/4R2K w - -|h6g7 g8g7 e1e8 g7g8 f7g8
1697|er|h2h6|6k1/1b3p2/pn2pPpQ/1p1qP3/1P1p1P2/P1r5/R7/4RBK1 b - -|c3g3 g1h2 d5h1 h2g3 h1h6 a2h2 h6f8 f1g2 b7g2
1697|e|d6d3|8/8/P7/4p1pk/4P1b1/1P1QK3/5P2/r7 b - -|a1e1 e3d2 e1d1 d2c2 d1d3 c2d3 g4c8
1697|qhD4|e6d5|8/8/8/3k1b2/pBp1pK2/P1P5/8/8 w - -|f4f5 e4e3 b4e7 e3e2 e7h4
1697|xs|g4h4|3r4/pbp2pkp/1pq1pNp1/2n1P3/2P2P1Q/1P6/P1Br1RPP/5RK1 b - -|c6g2 f2g2 d2g2
1698|1|f2f3|8/8/1P1k3p/6p1/3p4/2p2K1P/2P3P1/8 b - -|d4d3 c2d3 c3c2 b6b7 d6c7
1698|1|g3f3|8/8/5k2/pp2pP1p/2ppP2P/P2P1K2/1P6/8 b - -|c4c3 b2c3 d4c3 f3e2 b5b4
1698|Ms|g2g4|5Q2/p6p/5pp1/6rk/3Bb1Pq/7P/PP3P2/R5K1 b - -|g5g4 h3g4 h4g4 g1f1 e4d3 f1e1 g4e2
1698|cf|e4g5|5r1k/2q3pp/p3Q2n/2p2pN1/2Pb3P/p2R1P2/B4P2/5RK1 b - -|c7g3 g1h1 g3h4 h1g2 h4g5
1698|va3|e3e4|7r/6p1/1p2k1p1/pP1RPp2/P3P3/5K2/5P2/8 b - -|f5e4 f3e4 h8h4 f2f4 h4f4 e4f4 e6d5 f4g5 d5e5
1698|x|g3h4|5rk1/5Rp1/4p3/4P3/2pP1Q1K/2P4P/Pr3RP1/4q3 b - -|e1f2 f4f2 b2f2 f7f2 f8f2
1699|1|d5d4|8/p7/7p/pK2k1p1/2pp1p2/P1P2P1P/1P4P1/8 w - -|b5c4 d4c3 b2c3
1699|Pq1|g5h4|8/8/8/1p6/4K1Pp/2k5/2P5/8 w - -|g4g5 h4h3 e4f3 b5b4 g5g6 c3c2 g6g7 h3h2 f3g2 b4b3 g7g8q
1699|f|c1c7|8/2R2pk1/5bp1/3r4/Q3p3/3qB2P/5PP1/6K1 b - -|d3d1 a4d1 d5d1 g1h2 f6e5 g2g3 e5c7
1699|hD5|g6f7|8/2pn1K2/1p6/pP3P2/3k4/2N5/P7/8 b - -|d4c3 f7e7 d7e5
1700|Mas|a8g8|6rk/pp3p1p/2qb1pr1/5N2/1P3P1Q/2P2R2/p5P1/4R2K w - -|h4h7 h8h7 f3h3 g6h6 h3h6
1700|Mfs|g4h5|rnb2rk1/1p3p1p/p4npQ/4R1Nq/2B5/3P4/PPP2P1P/2K1R3 w - -|c4f7 f8f7 e5e8 f6e8 e1e8 f7f8 e8f8
1700|Ms|f4f5|1r2k2r/1q2pp1p/3p2p1/5P2/2b1P1P1/p3Q2P/3RN3/KN5R b k -|b7b2 d2b2 a3b2
1700|af|f2e2|r7/ppb2rkp/2p1QNp1/8/8/3PP2P/PPP1K1Pq/R4R2 b - -|h2g2 f1f2 g2f2 e2f2 f7f6 e6f6 g7f6
1700|cf|c4c6|1r2k1n1/4p2R/2Q1b3/3RP3/r4PP1/qP6/P7/1K3B2 b - -|e8f8 c6a4 a3a4 d5d8 b8d8 b3a4 d8d1 b1b2 d1f1
1700|q4|c4c5|8/8/5p2/p1K2P2/3p2B1/8/1k6/8 b - -|a5a4 c5d4 a4a3 g4h5 a3a2
1700||f8d6|r3k2r/ppq2pp1/2pbpn2/6N1/2Q2B2/3P2P1/PPP4P/R4RK1 w kq -|g5e6 f7e6 c4e6 c7e7 e6d6 e7d6 f4d6
1701|3|e2f2|8/8/6p1/8/4kP2/6r1/5K2/5R2 b - -|g3f3 f2g1 f3f1
1701|6|c1h1|8/5p2/4p3/k2p1pP1/3P4/1p2P2P/1P2QK2/7q w - -|e2e1 h1e1 f2e1
1701|D6|c7c5|8/4kpp1/1p5p/p1q1P2P/3Q1PP1/6K1/1P6/8 w - -|d4c5 b6c5 g3f3 e7e6 f3e4
1701|M|b4a4|4B2k/p2QR3/1p5p/2q1P1pP/K1P1b3/8/PP4P1/8 b - -|e4c2 b2b3 c5a5
1701|M|g7g8q|6Q1/7B/8/2p1p3/ppP2k2/3K4/P7/7q b - -|h1d1
1701|M|g8h8|rn3r1k/ppq1p1b1/3p1np1/4N1Np/3P2bP/1QP1P3/PP3PPB/R3K2R w KQ -|e5g6
1701|d|d7e5|r4bk1/2q2pp1/p2p1n1p/NppPn3/5B2/P4B1P/1PPQ1PP1/4R1K1 w - -|f4e5 d6e5 d5d6 f8d6 f3a8
1701|e|g1g2|7r/1b1k4/1p1bp3/pP1p2p1/P2P2P1/6Br/3N1PK1/R4R2 b - -|d6g3 f2g3 h3h2 g2g1 h2d2
1702|Mas|c1c7|1k2q2r/p1R3p1/1n2p3/5p2/3P4/1Q3Bp1/5PP1/5RK1 b - -|h8h1 g1h1 e8h8 f3h5 h8h5 h1g1 h5h2
1702|Mfr|g2h3|8/R3Nkp1/3ppp2/7R/p1pP4/5P1K/4nP1P/6r1 b - -|e2f4 h3h4 g7g5 h5g5 f6g5
1702|Mks|c3b2|5rk1/3Q1ppp/4p3/1p6/2r3n1/P4R2/1pB1KPq1/3R4 w - -|d7f7 f8f7 d1d8 f7f8 f3f8
1702|Pq1|g4f5|8/8/8/pK3kp1/P1P5/8/8/8 w - -|c4c5 g5g4 c5c6 f5e6 b5b6 g4g3 c6c7 e6d7 b6b7 g3g2 c7c8q
1702|afrs|g2h3|8/1p3pk1/p3p1p1/2PpPr2/3P4/r3nNRK/8/2Q5 b - -|f5h5 f3h4 h5h4 h3h4 e3f5 h4h3 a3g3
1702|eq|c3a3|1r4k1/5pp1/4p3/3p2P1/b4P2/r2B4/P1P4R/2KR4 w - -|d1h1 g8f8 h2h8 f8e7 h8b8
1702|fh|e4d5|r1b1r1k1/3p1p1p/1p3Q2/p2P4/5P2/P6P/1PP2nP1/2K1RB1R b - -|e8e1 c1d2 f2e4 d2e1 e4f6
1702|gd|b3a3|r4rk1/pp1bppbp/6p1/q1p5/2PnPN2/R1NB2B1/1PQ2PPP/5RK1 b - -|a5a3 b2a3 d4c2 d3c2 g7c3
1702|p|d5d4|r1b1r1k1/pp3ppp/2n1pqn1/b7/3pP3/P1N2NP1/BP1BQP1P/2RR2K1 w - -|d2g5 f6f3 e2f3
1702|q|f6e4|6k1/1q3pbp/3p2p1/R1pP4/2P1nP2/1rNQ2PP/5BK1/8 w - -|d3e4 g7c3 e4e8 g8g7 a5a8 b7a8 e8a8
1703|5|f3h2|8/2p5/2P1K1k1/4p1p1/4N1P1/8/7n/8 w - -|e6d7 h2g4 d7c7
1703|Mas|f6g8|4rknR/p3qp2/1p1r4/2p3N1/3pP3/5PPQ/PPP3P1/2K5 w - -|h8g8 f8g8 h3h7 g8f8 h7h8
1703|Md|d6e6|8/5R1p/4Q1pk/2pP4/3bP3/7P/6BK/4q3 b - -|d4g1 h2h1 g1f2 g2f1 e1f1 h1h2 f1g1
1703|MfsC|h6e6|1r4k1/1pQ2ppp/p1n1q3/8/8/1P2PN2/5PPP/3R2K1 w - -|c7b8 c6b8 d1d8 e6e8 d8e8
1703|Mvs|f2f3|8/6pk/6np/p1QNp3/P1P1P3/3PPK2/3q2P1/8 b - -|g6h4 f3g4 d2g2 g4h4 g7g5 h4h5 g2e2
1703|M|a4a8|R1b1k2r/1p3ppp/2p1p1n1/6P1/4P3/b1q1B1Q1/1PP2P1P/2K2B1R b k -|c3e1
1703|M|f3f4|6r1/ppp5/1k4r1/1P2R3/P1PPbq1b/6PP/5P1Q/R5K1 w - -|a4a5
1703|s1|h4h5|8/5k2/8/6KP/ppp2P2/8/PPP5/8 b - -|b4b3 a2b3 c4c3 b2c3 a4a3
1704|ML|f4e6|4k3/2R4p/pp2N3/6p1/7n/1P4KP/PB3P2/3r4 b - -|d1g1 g3h2 h4f3
1704|Mqr|c4a4|8/4R2p/1p5k/p3pK2/r2b3P/6P1/8/8 w - -|g3g4 d4e3 g4g5 e3g5 h4g5 h6h5 e7h7
1704|c|d3d2|6k1/5pp1/p2ppb1p/Np6/1P1Pb3/P7/B2R1PPP/2r2NK1 b - -|f6g5 a5b3 g5d2
1704|e|a3c2|4r1k1/3b1ppp/8/8/2Q1P3/1P3P2/P1Nq2PP/4R2K b - -|e8c8 c4d4 c8c2 d4d2 c2d2
1705|D6|e5e6|8/6pk/2q1Q3/3p1P1P/1p1P4/4P1K1/8/8 b - -|c6e6 f5e6 h7g8
1705|Mxcs|b6c5|4Rrk1/p4pbp/b5p1/2q5/5Q2/1BP2P1P/PP4P1/7K w - -|f4f7 g8h8 f7g8 f8g8 e8g8
1705|P|f1f4|3Q4/pp4pk/7p/2P2q2/1P3R2/4p1P1/P6P/7K b - -|f5b1 h1g2 e3e2 d8e8 e2e1q e8e1 b1e1
1705|aPr|h3h4|8/5p2/5k2/7p/2B2P1P/1p6/2pK4/1rR5 b - -|b3b2 c1c2 b1d1 d2d1 b2b1q
1705|afs|f4f3|4rr1k/7p/p1p3RN/1p1pq3/4p2Q/P4p1P/1P3PP1/6K1 w - -|g6g8 f8g8 h6f7 h8g7 f7e5 e8e5 h4g3 g7f7 g3e5
1705|m|b6b4|r1b1k2r/pp3ppp/2nQ1n2/8/1q6/2N3P1/P3PPBP/R3K1R1 w Qkq -|g2c6 b7c6 d6b4
1705|v4|e2d1|8/8/1p6/p7/8/1P2p1K1/k7/3B4 b - -|e3e2 d1e2 a2b3
1705|v|e7h4|r2q4/pp5k/2pp2pp/8/3PP2b/2N1PQ2/PP6/2K3R1 w - -|f3f7 h7h8 g1g6 d8f8 f7f8 a8f8 g6h6
1705|x|h2h3|6k1/5p2/p1R1qb2/6p1/P7/1PN2Q1r/1KP5/8 w - -|f3f6 e6f6 c6f6
1706|D3|e6e7|8/4P3/2k5/4R2p/4KP2/2p5/8/3r4 b - -|d1e1 e4d4 e1e5 f4e5 c6d7 e7e8q d7e8 d4c3 h5h4
1706|D5|g7g5|8/n4p1p/3k4/PP4p1/2K5/6P1/7P/8 w - -|b5b6 a7c6 a5a6 c6e5 c4b5
1706|Mf|g5h4|6k1/pp6/4n3/3R3K/2P4B/1P5P/6r1/7N b - -|e6f4 h5h6 g2g6
1706|Mks|c4b6|r5k1/6b1/1N5p/3qB1p1/8/3P1rPb/5P1P/1R1QR1K1 b - -|f3g3 e5g3 d5g2
1706|Mvs|c5c6|3r1rk1/1b3ppp/ppq1p3/8/2P2Q2/2N5/PP4PP/3R1R1K w - -|f4f7 f8f7 d1d8 c6e8 d8e8 f7f8 f1f8
1706|M|b1c3|r5k1/p2Q1ppp/1p6/3b4/4q3/1PN3P1/PB3K1P/R3rB2 b - -|e4e3
1706|M|g2g4|R7/8/3k4/6p1/3BR1Pp/2P1P2P/5P1K/1r3r2 b - g3|f1f2
1706|c|f8d6|3rk2r/1pp2ppp/p1pb1n2/8/4P3/2N2P2/PPP2P1P/R1B2RK1 w k -|e4e5 d6e5 f1e1 e8g8 e1e5
1706|m|f6d5|r1r3k1/1n1qppbp/1p1p2p1/3n4/1PPN4/8/1BQ1BPPP/R4RK1 w - -|a1a8 c8a8 c4d5
1707|7|e3e2|8/5r2/5r1p/kp5P/5P2/5K2/4QP2/8 b - -|f6f4 f3g3 f4f3 e2f3 f7f3
1707|Mqr|a2a3|1r1q2k1/p4pp1/3p3p/4p3/2PpP3/K4P1P/2RQN1P1/5B1R b - -|d8b6 c2b2 b6a6 d2a5 a6a5
1707|M|b5c4|8/1Q3p1p/p5pP/4p1P1/2k1P3/P1p2P2/q1r5/7K w - -|b7d5
1707|p|d2d3|1r6/4qppk/2p1p2p/p2pP3/P1pQ1P2/2PRP1P1/RP4PK/8 b - -|c6c5 d4d5 e6d5
1708|M7|g5g6|8/8/6P1/P6R/1P2R2K/5q1P/7k/8 b - -|f3g3
1708|Mads|h3f3|r2q2k1/1p5p/p5p1/3p1p2/2pP3r/2P1PQ2/PP1NBRPb/R6K b - -|h2g3 h1g1 h4h1 g1h1 d8h4 h1g1 h4h2 g1f1 h2h1
1708|M|a1b1|1r5k/4RQ1p/6p1/q1p1P3/2P2P1P/1p1RP3/1P4P1/1K6 b - -|a5e1 d3d1 e1d1
1708|fs|c8g4|r3rn2/pp3pk1/3q2p1/6Np/1P1P1pb1/PQ6/5PPP/R4RK1 w - -|b3f7 g7h8 f7e8 a8e8 g5f7 h8g7 f7d6
1708|q1|g4g3|8/8/2k4p/P7/4K3/5Pp1/8/8 w - -|e4e3 c6b5 f3f4 b5a5 f4f5 g3g2 e3f2 g2g1r f2g1
1708|q4|f5f6|8/8/4BK2/3p4/7p/Pbk5/7P/8 b - -|d5d4 e6f5 b3c2 f5g4 d4d3
1709|P|d7d8q|r2Q4/6k1/4P3/2B2b2/1pP2p2/pP5p/P2R4/3K4 b - -|a8d8 d2d8 h3h2 d1d2 h2h1q
1709|i|f3g5|r2qr3/pb3pkp/1pn3p1/6N1/3Pp3/2N4P/PP1Q1PP1/1K1R3R b - -|e4e3 f2e3 d8g5
1709|x|e5e2|4r1k1/p3qpbp/2Qp2p1/1pp5/8/8/PPPRrPPP/4R1K1 w - -|d2e2 e7e2 c6e8 e2e8 e1e8
1709|z1|g6g5|8/5K2/8/6p1/4k1P1/8/8/8 w - -|f7g6 e4f4 g6h5
1709|zq|d3f5|8/p6p/1p4p1/3k1BP1/PP3P2/4K3/8/8 b - -|g6f5 e3d3 a7a6 d3e3 d5c4
1710|4|e6d7|8/3k4/8/B1p5/PbP1p3/4K3/8/8 w - -|a5b4 c5b4 e3e4
1710|MsE|g7c3|r1q1r1k1/pp1bpp1p/2np2p1/2p5/1PB1PQ2/P1bP1N1P/2P2PP1/1R2R1K1 w - -|f4f7 g8h8 f3g5 c3g7 f7g8 e8g8 g5f7
1710|M|c3a3|2b3kr/ppNp1ppp/8/2Q1p3/3nn3/R7/q2B1PPP/3K1BNR b - -|a2d2
1710|M|e2d1|r3k2r/p4p1p/q1p1p3/3p1p2/Nb1P4/1P2PQ2/P4PPP/R1RK4 b kq -|a6d3
1710|M|f2f1|8/p4pkp/3p2p1/8/8/2NQ4/Pq4PP/4rRKR b - -|b2b6 d3d4 b6d4
1710|kc|g4e2|4R3/p2r2kp/1p4p1/2p2p2/2B5/8/P2qQPPP/6K1 b - -|d2c1 e2f1 d7d1
1710|p|e7e8q|4Q2R/6k1/5pb1/4r2p/7P/4N3/4K3/8 b - -|g6e8 h8e8 e5e8
1710|r|g7g6|8/8/5pRp/1b6/1k1p1P2/4p1P1/1P4P1/4K3 b - -|d4d3 g6f6 d3d2 e1d1 b5a4
1711|Md|a4c2|7R/1b4p1/5n1B/4N3/1p2P1P1/5P1k/1Pq2K1P/8 w - -|h6d2 f6h5 h8h5
1711|h|e6f6|8/p3PR2/kp3KP1/8/2q2B2/3p4/PP6/8 b - -|c4f4 f6g7 f4e5
1711|q|h2h5|8/8/2p5/4p1kR/4Kp2/5P2/8/8 b - -|g5h5 e4e5 h5g5 e5e4 c6c5 e4e5 c5c4 e5e4 c4c3
1711|v|g5g6|8/8/3k2P1/4pB1n/4K3/8/8/8 b - -|h5g3 e4f3 g3f5
1711|zD|g7c3|8/8/6p1/3k4/1p4P1/1PB2K2/8/8 b - -|b4c3 f3e3 d5c5 e3d3 c5b4 d3c2 g6g5
1712|MasO|d2c3|6k1/1pp2pp1/3p3p/p2P1r1q/2P5/1PQ2bP1/PB3P1P/4R1K1 b - -|h5h2 g1h2 f5h5 h2g1 h5h1
1712|MsC|d4f5|2r3k1/1R3pb1/p3b3/2qp1NQB/8/3n4/P5PP/5R1K b - -|d3f2 f1f2 c5c1 g5c1 c8c1 h5d1 c1d1 f2f1 d1f1
1712|Mv|b2b1q|1Q6/6kp/3R2p1/5p2/5P2/P6P/7K/rq6 w - -|d6d7 g7h6 b8f8 h6h5 d7h7
1712|M|e6f5|r1b2r2/pp3pk1/1n4p1/3pPpB1/2nP4/2P4Q/4q1PP/5RK1 w - -|g5f6 g7g8 h3h8
1712|M|h8d8|3r4/pp1kb1pp/3r1pq1/4pn2/2Q5/1B3PP1/PPP4P/3R1R1K w - -|b3a4 b7b5 a4b5
1712|P|c7e7|8/pB2q1kp/2P2p2/4rpp1/2Q5/6P1/PP3P1P/6K1 w - -|c6c7 e5c5 c4c5 e7c5 c7c8q
1712|dD|f6g6|3r1r1k/2p3pp/2b3q1/1p6/p7/4QN1P/PP3RPK/5R2 w - -|f3e5 g6d6 f2f8 d8f8 f1f8 d6f8 e5c6 f8d6 c6e5
1713|4|g6h5|2b5/4k3/1p1p4/p1pP1pPp/P1P2P1K/1P4P1/8/8 w - -|h4h5 e7f7 h5h6 f7g8 h6g6 c8d7 g6f6
1713|Mas|e2f3|7r/p1pk1p2/3P4/5Npq/4Q1p1/BPP1PPP1/P5Br/3R1RK1 b - -|h2g2 g1g2 h5h2
1713|Mdr|c1f4|2k4r/ppp3p1/3p1b2/4n3/5B2/3P2K1/PPP3P1/R4R2 b - -|f6h4 g3h2 h4f2 f4h6 h8h6
1713|Ms|d8d2|r1b2rk1/5ppp/p1n5/2N3PQ/1pp5/8/PPPq2PP/4RRK1 w - -|h5f7 f8f7 e1e8 f7f8 f1f8
1713|MvcsC|c8c2|5rk1/pR3ppp/1b2p3/3pP2Q/3p1PB1/3P1N2/P1r1qP1P/6K1 w - -|h5f7 f8f7 b7b8 c2c8 b8c8 b6d8 c8d8 f7f8 g4e6 g8h8 d8f8
1713|M|e7d6|2rq1r2/pb4Q1/2pkp1Bp/1pbn4/3P4/5N2/PP3PPP/2R2RK1 w - -|d4c5
1713|m|c6d4|r2r2k1/1R4bp/3Nb1p1/2Pp2p1/3n2P1/3B1P2/3KN2P/7R w - -|b7g7 g8g7 e2d4
1713|s|h3h2|8/Pk3p2/1P4p1/2P3P1/8/2K2P2/r6p/6B1 w - -|g1h2 a2h2 c5c6
1714|M2as|f3g2|2r2rk1/1p3ppp/p1b1p3/3nP3/1P6/P5Pq/1B1Q1PBP/2R2RK1 b - -|h3g2 g1g2 d5f4 g2g1 f4h3
1714|Mc|b3d1|5rk1/1pp2p2/5Pp1/pB1P2qp/8/4rP1K/PP1N3P/R2Q3R b - -|g5g4
1714|M|f6e5|r1b1qrk1/6p1/7Q/2npbp1P/2P1p3/1P2P1R1/1B1N2P1/2KR4 w - -|g3g7 e5g7 h6g7
1714|M|h4h3|2k2rnr/Q1p5/p1NP1p2/Pp2p3/4P1q1/7p/1P3PP1/R4RK1 w - -|a7c7
1714|afs|a8f8|5r2/p3p1b1/6kp/1p2P3/1q2r3/1P3Q2/5P1P/R2R3K w - -|d1g1 g6h7 g1g7 h7g7 a1g1 e4g4 g1g4 b4g4 f3g4
1714|h|h4f4|Qn2k3/p1p2pb1/1p2p1p1/4P3/3P1r2/8/q2N3P/1R2K2R w K -|a8b8 e8d7 b1c1 g7e5 d4e5
1714|kvas|c2f2|3r2k1/p4p2/1qpPp1p1/4P3/5P2/4n1PK/PB3Q1P/R7 b - -|g8g7 g3g4 d8h8 h3g3 e3f5 g4f5 h8h3 g3g2 h3h2 g2h2 b6f2
1714|p|h4h5|4rqk1/pp3rb1/2pp2Q1/4p1BP/2PnR3/2N5/PP3PP1/5RK1 b - -|e8e6 e4d4 e6g6
1714|v|d5c4|r5k1/5ppp/1pR1p3/1P2P3/q1pP4/8/5PPP/rR2Q1K1 w - -|b1a1 a4a1 c6c8 a8c8 e1a1
1715|M2sE|g8h8|r6k/p2bn1bp/1pn3p1/2p1N3/4P3/PQPP2qP/1P4P1/1R3RK1 w - -|e5f7 h8g8 f7h6 g8h8 b3g8 e7g8 h6f7
1715|M3|h6h5|4r3/ppp5/3p4/5p1k/5P2/3P4/PPP1r3/1K3RR1 w - -|g1g5 h5h6 f1h1 e2h2 h1h2
1715|Md|e6f5|r2q2rk/p5p1/1p3bPB/4pb2/2ppP3/1P3P2/P1P5/2K3RR w - -|h6g5 f5h3 h1h3
1715|Mxs|e4d5|1r1r2k1/pq2ppb1/6p1/2pP2Pn/8/P1B2P1R/1PPQ4/1NKR4 b - -|b7b2 c3b2 g7b2
1715|M|a4c5|8/p5pk/8/1pN5/3P4/2PKR3/bP5r/8 b - -|a2b1
1715|M|e7d5|r3kb1r/1b3ppp/p2p4/3np1B1/1PBq4/N4P2/P5PP/R2QK2R w KQkq -|d1a4 b7c6 a4c6
1715|df|f6d5|1r3r1k/4n1pp/3bb3/p1pn1p2/Pp3P1q/1P1PN2P/BBP1N2Q/1K4R1 w - -|b2g7 h8g8 g7f6
1715|gacf|e7c6|1rbR4/6pk/p1n4p/2p2p2/8/1PB3PP/2B2P2/6K1 w - -|d8c8 b8c8 c2f5 g7g6 f5c8
1715|h|g4f3|r5k1/6p1/p3p1r1/8/2PPQ2p/1P3pqn/8/R4R1K w - -|e4a8 g8h7 a8f3
1715|p4|b7a6|8/2k3p1/B3b3/3p3p/3Pp1p1/4P1P1/4KP1P/8 b - -|c7b6 a6d3 e4d3
1715|v|d3c3|r5k1/5ppp/r3p3/3pP3/2q2P2/PpR5/1P3QPP/1K2R3 b - -|a6a3 b2a3 c4c3
1716|1|b3b2|8/pp6/8/k1p2p2/2Pp1Pp1/P2P2P1/1KP5/8 b - -|a5a4 c2c3 d4c3 b2c3 a4a3
1716|Md|c8b7|8/1Q2kpp1/p6p/5B2/3P3q/P1P5/1P4Pb/7K b - -|h2c7 f5h3 h4e1
1716|Mv|g2g4|6k1/7p/5pp1/5q2/P2Q2rP/8/1P6/K3R3 w - -|d4d8 g8g7 e1e7 g7h6 d8f8 h6h5 e7h7
1716|M|d7d8q|R2Q4/4Qn2/6qk/7p/5ppP/4P3/5PPK/8 b - -|g4g3 f2g3 f4g3 h2g1 g6b1 d8d1 b1d1
1716|Ps|b5c4|8/8/5P2/2k5/p1b2R2/6K1/4r1PP/8 w - -|f4c4 c5c4 f6f7 a4a3 f7f8q
1716|e|d3d4|5b2/pp1kp3/4q3/3pP3/2pK4/2N2QP1/PPP5/8 b - -|e6b6 d4d5 b6c6 d5d4 c6f3
1716|f7|c5b4|1r6/8/2p3R1/pp2p1Pp/1k2P2P/1P3P2/PKP5/3q4 w - -|g6c6 d1d4 c2c3 d4c3 c6c3
1716|fs|f5g4|k6r/pp3p2/2p5/3p4/2nP1PQ1/qPN3R1/P1P1N3/3K4 b - -|h8h1 e2g1 h1g1 g3g1 c4e3 d1e2 e3g4
1716|hD|e8e6|1k3b1N/p5pp/1p2r3/2q5/3p4/1Q4P1/PP4PP/5RK1 w - -|b3e6 d4d3 g1h1
1716|kfq|d4e5|2r2rk1/p3b1p1/4p1P1/4P2R/8/2Pp4/P2B3P/R5K1 b - -|e7c5 g1h1 f8f2 a1d1 c8f8 h5h4 f2f1 d1f1 f8f1 h1g2 f1f2 g2g3 f2d2
1716|p|d3b3|r2q1rk1/2p1bp2/p1n3pp/1p1n1b2/3P4/1Q3NB1/PPB2PPP/RN3RK1 b - -|c6a5 b3d5 d8d5
1716|x|c4b5|8/3b4/2p1p2b/1k6/6Q1/2P5/PP2p3/1KR2q2 w - -|g4b4 b5a6 b4c4 a6b7 c1f1 e2f1r c4f1
1717|6|b5b4|3q4/5Qpk/7p/3pP3/1p1P4/4PK2/8/8 w - -|e5e6 d8g8 f7f5
1717|6|h4d4|7k/p5p1/3p3p/4p3/1PPq4/3Q4/6P1/6K1 w - -|d3d4 e5d4 c4c5
1717|M6|d5e4|8/5Qpp/8/5p2/4kP2/6P1/4K2P/1q6 w - -|f7c4
1717|Macs|f8f6|r2q2k1/4p1b1/1n1p1rQ1/6N1/ppPP4/6B1/PP3PP1/2Kb3R w - -|h1h8 g8h8 g6h7
1717|MkrsR|f4e4|6rk/1pp4p/3p4/p2P1Pq1/2P1R3/1P3nrP/P3R1B1/5Q1K b - -|g3h3 g2h3 g5g1 f1g1 g8g1
1717|aPs|f7f8|4Qrk1/1p1P3p/p7/8/7q/6p1/PP4P1/4R1K1 w - -|e8f8 g8f8 e1e8 f8f7 d7d8q
1717|fr3|d7b7|8/1r6/1Pk5/2P2p1p/pPK2P1P/8/8/8 w - -|b4b5 c6d7 c5c6 d7c8 c6b7 c8b7 c4b4 b7b6 b4a4
1717|f|h3f5|r4rk1/pn3ppp/1p1p4/2pP1q1n/2PbNB2/5PP1/P1Q3NP/R3R2K w - -|g3g4 f5f4 g2f4
1717|g|d3e4|r2q1rk1/ppp3pp/1b1p1pn1/3P4/2B1Q1bB/5N2/PP3PPP/RN3RK1 b - -|g4f3 e4f3 g6h4
1717|i7|a4a3|7k/r6r/8/1Q6/8/p5K1/8/8 w - -|b5b8 h8g7 b8a7
1717|kcf|a8e8|4rk1r/1p3p2/1n2q3/p2pPpQP/P1pP4/2P3R1/1P4P1/3R2K1 w - -|g5g7 f8e7 g3g6 b6d7 g6e6
1718|4|c8d7|6k1/3Bbp1p/6p1/4P3/pp3P2/6P1/P5KP/8 b - -|b4b3 a2b3 a4a3
1718|Ms|h3h4|5k2/3Q1p1p/3Np1p1/p1b1P3/5PPK/1r6/qP5P/3R4 b - -|c5f2 h4g5 h7h6 g5f6 f2h4 g4g5 h4g5 f4g5 b3f3 d6f5 f3f5
1718|m|h5g4|1r5r/1q1k1p2/pb2p1p1/2p1PP2/2Pp2p1/1P3R1Q/P2B3P/R5K1 w - -|f5e6 d7c6 h3g4
1718|q7|c4c5|5r1k/6p1/8/p1Q4P/3P4/2P2pKP/P4P2/1r6 b - -|b1g1 g3h2 g1g2 h2h1 f8e8 c5e5 e8e5
1718|v|f2f3|8/6r1/p4Bp1/4p1P1/3p1k2/1Q3r2/P7/7K w - -|f6e5 f4e5 b3f3
1718|x|d2f2|7k/1pp4p/5r2/pN6/PP6/2P1n1K1/5RP1/8 b - -|e3f1 f2f1 f6f1
1719|5|f4f5|8/8/8/3p1K1k/p1nP2pP/P7/6N1/8 b - -|c4a3 g2f4 h5h4
1719|M|g2h2|7k/3R4/7P/4Np2/8/8/1r5r/5K2 w - -|e5g6 h8g8 d7g7
1719|M|h8g8|4bnk1/5R2/4p2Q/1p1p4/3q3P/1P6/6PK/8 w - -|h6f8
1719|af|e7g5|r3k2r/ppq2p2/2n1p1p1/6bp/Q2PB2P/2P2P2/P4P2/1R2K1R1 w kq -|b1b7 c7b7 e4c6 e8f8 c6b7
1719|ch|e1e8|3rR1k1/ppp2p2/1bb2p2/3N3p/1Pp5/5P2/1PP3PP/R1BK4 b - -|c6e8 d1e2 d8d5
1719|cr|f8f1|r2q2k1/pp1b2b1/3p2Qp/3P2pN/3p4/8/PP4PP/R4rK1 w - -|a1f1 d8e7 h5f6 e7f6 f1f6 d7e8 g6f5
1719|pf|c2c3|r2q1rk1/pp3pp1/2p1bn1p/3p4/3P1Q2/1BP1R1N1/PP3PPP/5RK1 b - -|g7g5 f4e5 f6g4 e5e6 f7e6
1719|r3|b7b8|1R6/P7/rP6/8/3p4/3kp3/8/1K6 b - -|e3e2 b8e8 a6b6 b1a2 b6a6
1720|3|a5a6|8/8/P4R2/2p1k3/4r2p/2PK3P/1P4P1/8 b - -|c5c4 d3c2 e5f6
1720|MsR|e7f8|2r2qk1/1p3r1p/p1n1p1pQ/3N1p2/8/7R/PP3PPP/4R1K1 w - -|d5f6 g8h8 h6h7 f7h7 h3h7
1720|Ms|g4g5|8/1p4kp/6p1/5pK1/3P1Q2/5NP1/r5q1/2R5 b - -|h7h6 g5h4 g2h2 f3h2 a2h2
1720|M|c7d6|r1r5/1R6/p1pp2pk/P1P2pn1/8/4qPPp/1Q2B2K/1R6 w - -|b2g7 h6h5 g3g4 f5g4 f3g4 h5h4 g7h6
1720|M|f2e3|r5k1/6bp/b2p1q2/p2P1P2/7P/2N1KP2/PPQ5/R6R b - -|f6d4
1720|P3|b3b4|6k1/1R4p1/2pK4/p3P3/1r6/8/8/8 w - -|b7b4 a5b4 e5e6 b4b3 e6e7 g8f7 d6d7 b3b2 e7e8q
1720|gm|e6c4|2kr3r/pp3pp1/2n2n1p/4p3/2b1P1P1/bR2B2P/P2N1PB1/2qQK1NR w K -|d1c1 a3c1 d2c4
1720|m|b8d7|r2q1rk1/pp1nnppp/2pb4/3p1b2/3P4/2PB1N1P/PP3PP1/RNBQR1K1 w - -|e1e7 f5d3 e7d7 d8d7 d1d3
1720||b6a5|r1b3k1/1p3ppp/p1n5/q2N4/3N1P2/8/PPPRB1PP/2K4R w - -|d4c6 b7c6 d5e7 g8f8 e7c6 a5c7 d2d8 c7d8 c6d8
1720||d7e8|4q1k1/1p5p/p1pp2pB/3b2Q1/1P1P2P1/2P4P/5P2/6K1 w - -|g5f6 e8e1 g1h2 e1h1 h2g3 h1f3 f6f3 d5f3 g3f3
1721|D3|c4c3|7r/7P/8/7R/8/2kpK3/8/8 w - -|h5c5 c3b4 c5c7
1721|ML|c7c8q|R1Q5/5ppk/4p2p/3nN3/3PK3/4PP2/2r3PP/8 b - -|f7f5 e4d3 d5b4
1721|Ms|g7g6|r2q1r2/1pp2p1k/p1b1n1p1/4BR2/2p3Q1/P2P3P/1PP3P1/4b1K1 w - -|f5h5 g6h5 g4h5 h7g8 h5h8
1721|M|g3f2|3q4/pp4p1/1b5k/4r1p1/2Q5/1B6/P4pK1/5R2 w - -|f1h1 h6g6 c4f7
1721|c|e8g6|r4r2/2p1n1k1/pp1p2qp/3Ppb2/2P2p1R/2NB1P2/PP1Q2P1/R5K1 w - -|h4g4 g6g4 f3g4
1721|fh|f8f2|r5k1/6pp/p1p1p3/2PpB3/3P4/P3q2b/5r2/R3Q1K1 w - -|e1e3 f2g2 g1h1
1722|M|h2g3|r3kb1r/pp2ppp1/n7/B2p4/3P4/5NPq/PPP1P3/RN1Q1RK1 b kq -|h3g3
1722|c|c4b3|r1bk3r/3pn1b1/p2Qp1p1/1p3qN1/5P1p/1p2B2P/PPP3P1/2KR3R w - -|g5e6 f5e6 d6e6
1722|er3|d7c8|1rk5/7R/3p4/3K4/p7/Pp2P2P/8/8 w - -|d5c6 c8d8 h7h8 d8e7 h8b8
1722|er|c6h6|7r/8/P6R/2p1pk2/2Pp4/3P4/6r1/R1BK4 b - -|h8h6 c1h6 g2g1 d1c2 g1a1
1722|fs|f4f5|3r4/pp3k1p/2p3p1/2Pp1P2/P2qn1Q1/6P1/5P1P/2R1R1K1 b - -|d4f2 g1h1 f2e1 c1e1 e4f2 h1g2 f2g4
1722|vd|f8g8|6r1/2QN1ppk/4pn2/3p1q1p/1bpB4/4P2P/5PRK/8 w - -|d7f6 g7f6 c7f7 h7h6 f7g8
1723|M|f5h6|r4q2/pp3pp1/2p1b1kn/3nP1N1/6QP/2P5/P4PP1/R3R1K1 w - -|h4h5
1723|P|e5f5|6k1/5q2/5b2/PQ3K2/5P2/3B4/1p6/8 b - -|f7h5 f5f6 h5b5 d3b5 b2b1q
1723|afrs|c2c3|r3r3/p4pkp/6b1/4N3/1PBn2P1/2PP3P/P6R/4R1K1 b - -|e8e5 e1e5 d4f3 g1f1 f3e5
1723|p|d6e6|r3kbnr/pppb3p/2n1qpp1/1B2p3/P3P1P1/BP3P2/2PP3P/R2QK1NR w KQkq -|b5c4 f8a3 c4e6 d7e6 a1a3
1723|p|g1g3|1r2k2r/4bp2/3p4/4p3/2B1R1pP/1P4q1/PK1Q3N/8 w k -|e4g4 g3h3 c4f1 h3h4 g4h4
1723|q1|f6f5|8/8/1p6/p3kp1p/PP5P/2P1K3/8/8 w - -|b4a5 f5f4 e3f3 b6a5 c3c4 e5d4 f3f4 d4c4 f4g5 c4b4 g5h5
1723|vd|f2f4|2b2rk1/5ppp/3p4/2pPb1B1/P2pPP1P/1q6/1P2Q3/2KR2R1 b - -|d4d3 d1d3 e5b2 e2b2 b3d3
1723|v|d3e4|r1b1k2r/ppp2ppp/8/2bq4/2N1P3/8/PP3PPP/R1BQKB1R b KQkq -|c5f2 e1f2 d5d1
1900|Mf|d7c7|2r5/1bk1p2R/3pQ3/1p1P1P2/1q2PN2/rPpn1P2/P7/1K6 w - -|e6e7 c7b6 e7b7 b6a5 b7a7
1900|MqO|a1a7|Nn3rk1/Rp3ppp/5p2/8/1b1P4/1b6/1P2PPPP/2K2BNR b - -|f8c8 a8c7 c8c7 c1b1 b4d2 e2e3 c7c1
1900|M|g5f6|3r3k/pbN2B1p/1p3PpP/8/n1P1nB2/4P3/2R1KP2/6R1 b - -|e4c3 c2c3 a4c3 e2f1 d8d1
1900|zD4|e4f5|8/3b4/3k1p1p/pp3B1P/3K2P1/P7/1P6/8 b - -|d7f5 g4f5 a5a4
1901|6|f6f4|8/6p1/7k/6p1/4QqPp/5P1P/5K2/8 w - -|e4f4 g5f4 f2e2 h6g6 e2d3 g6f7 d3e4
1901|Mas|d3d2|r3B2k/1p2Q1p1/7p/p2P4/4P1PP/6K1/PP1pq3/8 w - -|e7f8 h8h7 e8g6 h7g6 f8f5
1901|Mcs|d8d2|r1b2rk1/1pp2ppp/p4b2/7Q/8/1BP1R3/PP1q1PPP/2R3K1 w - -|h5f7 f8f7 e3e8
1901|Ms|f1g1|6k1/1b1R2pp/p3p3/1pb1Pr2/6R1/P1N5/BPP2P1n/6K1 b - -|c5f2 g1h2 f5h5 g4h4 h5h4
1901|M|c7d6|7r/Q3p2p/3kBnp1/1pn4q/3P4/5P1P/PP2r1P1/2R3K1 w - -|a7b6
1901|M|c8b8|1k2r3/5R2/2R5/2B5/2p5/1qP5/p5P1/6K1 w - -|c5d6 b8a8 c6a6
1901|M|f1g1|5R2/8/3NpPpk/4P2p/6nP/5r2/7r/4R1K1 b - -|f3g3 g1f1 h2f2
1901|aqs|e4d4|2k1r2r/ppp2pp1/8/4P1q1/3Q2p1/B5P1/P3PPK1/R4R2 b - -|h8h2 g2h2 g5h5 h2g2 h5h3 g2g1 e8h8 d4g4 h3g4
1901|im|e3d4|r4rkb/p1p2p2/1p1p2bP/2nN4/1PPq2P1/8/P3B1P1/R2QK2R w KQ -|h6h7 g8g7 d1d4
1901|vf|c8a6|r2qkb1r/p3pppp/b2p4/3Q4/4n3/8/PPP2PPP/RNB2RK1 w kq -|d5c6 d8d7 c6a8
1901|x|e7g5|6k1/7p/R3P3/1p1nK1b1/3p3Q/8/2P3qP/8 w - -|a6a8 g8g7 a8a7 d5e7 a7e7 g5e7 h4e7
1902|D|g3h2|2kr1b1r/1bp5/3p1p2/RN1Ppq2/1QB4p/7P/5P1B/5RK1 b - -|h8g8 h2g3 h4g3 b5a7 c8d7 c4b5 d7e7
1902|Mvd3|c6c5|8/p4RRp/1k4p1/1pp5/2pP2P1/P1r5/7r/1K6 w - -|f7f6 b6a5 g7a7
1902|M|c6a5|r1b1k1nr/pppp1ppp/5q2/N7/4P3/8/PPPP2PP/RNBQ1BKR b kq -|f6d4
1902|kc|g3h3|1k1rr3/ppp2p2/5n2/3P1nB1/3P4/2N4K/PPP4P/R6R b - -|e8h8 h3g2 d8g8 h2h4 f5h4
1902|kvafr|f8f7|rnb3k1/pp3rb1/3qpp1B/3p3Q/8/7R/P1P2PPP/1N4K1 w - -|h6g7 f7g7 h5e8 d6f8 h3h8 g8h8 e8f8 h8h7 f8c8
1902|p|d4d5|r2qk2r/pQp2ppp/2n1b3/3P4/1nB5/5N2/PP1N1PPP/R3K2R b KQkq -|a8b8 b7c6 b4c6
1902||b4b2|2r4k/6p1/1p2R2p/p1p5/P2q4/5Q2/1r4PP/4R2K w - -|e6e8 c8e8 e1e8 h8h7 f3f5 g7g6 e8e7 d4g7 e7g7
1903|M7|a6a5|1K6/p3P3/1p5p/k4p1P/2Q3p1/P5P1/4r3/4r3 w - -|c4b4 a5a6 b4a4
1903|MasO|c3b2|r1bq1rk1/pp2bp1p/4pBp1/8/7Q/3B1R2/PpP2PPP/R5K1 w - -|h4h7 g8h7 f3h3 h7g8 h3h8
1903|P|e5d5|4R3/7p/3BP1k1/P2r2p1/5bK1/3p4/7P/8 w - -|e8g8 g6f6 e6e7 f4d6 e7e8q
1903|adf|c5e6|5rk1/q5pp/4N3/1p2P1p1/1P1P1rP1/1R3B2/5QKP/8 b - -|f4g4 f3g4 f8f2 g2f2 a7a2 g4e2 a2b3
1903|fD|g5f6|8/2r5/2pNpk2/p1Pp4/8/P1P2K2/8/8 w - -|d6e8 f6e7 e8c7 e7d7 c7a8
1903|fs|c8b8|1k1r2r1/pp4b1/3pq2p/QPpN3b/4PBnP/8/P1P1K1B1/R4R2 w - -|a5c7 b8a8 c7d8 g8d8 d5c7 a8b8 c7e6
1903|fs|f6e4|8/pq2r1k1/1p2r1p1/2pp3p/3Pn3/P1P2RQ1/3B2PP/5RK1 w - -|g3f4 e4d2 f4f8 g7h7 f3f7 e7f7 f1f7 b7f7 f8f7
1903|va|f1f2|rbR5/1p3k2/p1p5/3p1pn1/3P4/2PB1P1P/PPQ2KP1/4R2q b - -|b8g3 f2g3 h1e1 g3h2 a8c8
1903|zr1|c2d3|8/8/8/2k4p/1p3p1P/1PpK1P2/5P2/8 b - -|c5d5 d3c2 d5d4 c2c1 d4d3 c1d1 c3c2 d1c1 d3e2
1904|Mc|h6h5|2r3r1/p3qp1k/bp2p1p1/4P2p/5PQ1/7R/1P4PP/1B4RK w - -|g4h5 h7g7 h5h6
1904|Mr|b7a8|Qn2k2r/p1p1bppp/4b3/8/3P4/q7/P2B2PP/3RKBNR b Kk -|e7h4 g2g3 h4g3 h2g3 a3g3 e1e2 e6c4
1904|aqs|e8g8|r1b2rk1/pp2nppp/2n1p3/1Q6/8/3B1N2/q2N1PPP/1R3RK1 w - -|d3h7 g8h7 b5h5 h7g8 f3g5 a2c2 d2e4 c2e4 g5e4
1904|df|g7e5|4r1k1/pp5p/3p2p1/2p1q3/2PnNQ2/1P1P2PP/P5K1/1R6 w - -|e4f6 g8f7 f6e8 e5f4 g3f4
1904|hD|b5b6|5k2/8/RPB1p3/P6p/8/8/1K2b3/4b3 b - -|e2a6 b6b7 e1g3
1904|x|d7d1|4r2k/pp3p1p/8/5n2/8/1N3Q2/PPP1p1PP/3qR1K1 w - -|e1d1 e2d1r f3d1
1905|D1|f2f3|8/8/7p/3k2pP/4p1P1/4KP2/8/8 b - -|e4f3 e3f3 d5d4
1905|MW|f3e2|7k/6bp/P1pp2p1/8/6Pq/1BB4r/1PPQKP2/4R3 b - -|h4g4 f2f3 g4f3
1905|MsL|g5e7|3r1r1k/pb2b3/qpnNp2p/4P3/2pPB2P/P1P5/4KPR1/6R1 w - -|g2g8 f8g8 d6f7
1905|kdq|a5b4|6k1/2p2R1p/3b2p1/1p1K2B1/rp5P/2P4r/8/5R2 w - -|g5h6 a4a8 f7g7 g8h8 f1f7 d6f8 g7h7 h8g8 h6f8
1905||f1f2|4rrk1/p1p2ppp/1pn5/4N3/2NPq3/1QP5/PP2bRPP/4R1K1 b - -|e2c4 e1e4 c4b3 a2b3 f7f6 e5c6 e8e4
1905||f4d4|8/8/8/3k4/p2R3P/6P1/5K2/8 b - -|d5d4 h4h5 d4e5 h5h6 e5f6 f2e1 a4a3 h6h7 f6g7 h7h8q g7h8 e1d2 a3a2
1906|3|h6h5|r7/8/5R2/pp1pPp1p/5Pk1/P5P1/1P5K/8 w - -|h2g2 h5h4 f6g6
1906|M|f5d5|2k5/p1pr4/1p1b4/3Q4/3n4/1P1P4/P1P2PP1/R1B2RK1 b - -|d4e2 g1h1 d7h7 c1h6 h7h6 d5h5 h6h5
1906|q7|b5b4|8/2R4R/p3pkp1/5p2/1p6/7P/q4PP1/6K1 w - -|f2f4 e6e5 c7c6
1906|q|d3b5|4r3/2q2p2/6k1/1B3Rp1/4p1p1/1Q2P3/1P4K1/8 b - -|e8h8 b3f7 c7f7 f5f7 g6f7
1906|r7|f1f2|5r1k/ppp3p1/8/7p/6R1/1P6/P3rR2/6KQ b - -|e2e1 g1g2 f8f2 g2f2 e1h1
1906|vPr3|a7a5|8/4k3/2R1P3/r2PK1p1/5p2/p7/6P1/8 w - -|c6c7 e7d8 e6e7 d8c7 e7e8q
1906||b7d5|6k1/5pp1/4p2p/p2bP3/1p1PpPP1/qP4KP/P1Q5/4B3 w - -|e1d2 a5a4 d2c1 a4b3 c2c8 g8h7 c1a3 b4a3 a2b3
1907|D|f1e2|r4k2/2R3b1/5NQp/3p3K/3P4/6P1/4qPnP/8 w - -|f6g4 e2e8 c7g7
1907|M2as|e7f6|3r1q2/pp3kp1/2p1bbR1/4rp1Q/8/2PB4/P1K2P2/7R w - -|g6g7 f7g7 h5h7
1907|McrO|a1g1|5rk1/ppp3pp/8/3N4/3BP1b1/1P1P2q1/P1PQ4/6RK b - -|g3h3 d2h2 g4f3 g1g2 f3g2 h1g1 f8f1
1907|MsC|a8d5|1r4k1/2bb1ppp/p2p4/3q4/8/5PP1/P1Q3KP/1R2R3 w - -|b1b8 c7b8 c2c8 d7c8 e1e8
1907|M|h3g4|6k1/1R6/4pn1p/1PBp4/3P1pP1/5N2/2r2PP1/6K1 b - -|c2c1 g1h2 f6g4 h2h3 g4f2 h3h4 c1h1 f3h2 h1h2
1907|h|c4f7|3rr1k1/1p3B1p/1qpQ2p1/p3Pb2/1P6/P3PR1P/8/5RK1 b - -|g8f7 d6f6 f7g8 f3f5 b6e3
1907|m|e7f8|2r2Bk1/1b3pbp/p1q3p1/1p1Np3/1Pn1n3/PBN4P/5PP1/R2Q1RK1 b - -|e4c3 d5e7 g8f8 e7c6 c3d1
1907|vdc|g7f6|r3k2r/pp2qp1p/2n2p2/2b5/Q1B1b3/2p2N2/PP3PPP/R3R1K1 w kq -|e1e4 e7e4 c4f7 e8f7 a4e4
1908|Ms|c3e4|4r1k1/1pp2p2/p6p/3P1qp1/PPBRN3/1Q1n4/5PPP/6K1 b - -|f5f2 e4f2 e8e1
1908|Mvf|h8h5|2k5/ppp3p1/3q4/nB1n3r/4Q1p1/2P5/PP4P1/1K4N1 w - -|e4e8 d6d8 b5d7 c8b8 e8d8
1908|ar|f2g2|5rk1/2p3p1/1p1q4/p3p2p/3pP3/P2P2rP/1PPB2R1/R2Q2K1 b - -|g3g2 g1g2 d6g6 g2h1 f8f2
1909|Mc|h1e1|8/kpp5/p4p2/8/1P1Nqb2/2K5/Q4PP1/3Rr3 w - -|d4b5 a7b6 a2a5 b6c6 b5a7
1909|cfDs|f5e4|r4rk1/pp3pp1/2n1p2Q/3p4/3Pq3/2P2N2/PP3P1P/R3K1R1 w Q -|e1d2 e4h7 g1g7 h7g7 a1g1 g7g1 f3g1
1909|fs|f8b8|1r5k/6p1/p2b4/5p2/4q1n1/PQ3NPp/1B3P1P/2R3K1 w - -|b3b8 d6b8 c1c8 h8h7 f3g5 h7h6 g5e4
1909|vP4|b3c2|8/8/2P4P/4b3/1p6/8/2k1Kp2/8 w - -|h6h7 f2f1q e2f1 b4b3 c6c7 e5c7 h7h8q b3b2 h8h7
1910|2afs|c1b2|r4rk1/bp1q2p1/p4n1p/3pp3/1P6/P5P1/1B1QPPBP/R3R1K1 b - -|a7f2 g1f2 f6e4 f2g1 e4d2
1910|Mas|e8e5|8/6pk/1P5p/4Q3/7r/3pB3/4qPP1/5RK1 b - -|e2f1 g1f1 h4h1
1910|f|f3e5|1rb2r1k/1p1nb1p1/p3pq1p/P1p1N3/2B5/2P5/1P1NQPPP/R3R1K1 b - -|d7e5 e2e5 f6f2 g1h1 f2d2 e5b8 e7d6 b8d6 d2d6
1910|h|e7d7|2r3k1/p1rR2pp/p4p2/P2p1p1q/1P1P3N/2P1Q1P1/7P/4R1K1 b - -|c7d7 e3e6 h5f7
1910|v3|d2d3|1k1r4/p3pR2/1p6/8/2K5/2PR3P/PP2r2P/8 b - -|b6b5 c4b5 d8d3
1911|3|f7e6|8/p2rk3/1p2p1pp/2pR1P2/2P2K2/1P6/P5P1/8 w - -|d5d7 e7d7 f5g6
1911|Mas|e4d5|3r2k1/p3Kppp/1p2p3/3q4/2r5/4PR2/PP6/6RQ w - -|g1g7 g8g7 f3f7 g7g6 h1h7 g6g5 f7g7
1911|M|g8h8|r1bq1r1k/pp2b1p1/1nn1p3/2ppP1P1/3P1N2/2P5/PP3PP1/R1BQK3 w Q -|d1h5 h8g8 g5g6 f8f5 h5h7 g8f8 h7h8
1911|c|f1e2|r6k/1pp3p1/p2q3p/8/2B5/P7/1PP1KQ2/4R3 b - -|a8e8 e2f1 e8f8 c4f7 d6d7 e1e8 f8e8 f7e8 d7e8
1911|q5|b6a4|6k1/7p/8/2p2p1p/N7/P7/1PP2P2/2K5 b - -|h5h4 a4c3 h4h3 c3e2 f5f4 e2f4 h3h2
1911|s1|c4b5|8/2k5/1p2p1p1/pK3p2/3PpP2/4P2P/PP6/8 b - -|g6g5 f4g5 f5f4 e3f4 e4e3
1911|v|f5g5|4r3/1Q3p2/p4Ppk/6qp/8/2P5/P6P/R6K w - -|b7f7 g5e3 f7g7 h6g5 a1g1 g5h4 g7g6 e3f3 g6g2
1912|Ms|a3h3|2r2rk1/2bR1p2/3p1Pp1/p1pPp1Pp/2P1Q2N/7q/8/5RK1 w - -|e4g6 f7g6 d7g7 g8h8 h4g6
1912|PD|c3d3|5R2/8/8/7p/8/3K4/5p2/6k1 b - -|f2f1q f8f1 g1f1 d3e4 f1g2
1912|eq|a5a4|r4k2/6p1/5n2/4R1p1/p1B1p3/2p5/1r3PK1/4R3 w - -|e1h1 g7g6 h1h8 f8g7 h8a8
1912|e|d6d5|2kr3r/2p5/1p6/1Q1q1p2/R2P1P1p/3n2pP/4NnP1/2B2RK1 w - -|b5d5 d8d5 a4a8 c8b7 a8h8
1913|Maf|f7g8q|3r1qQ1/pp2k1nR/2p1p1PB/8/1bB1N3/8/PPP2P2/2KR4 b - -|d8d1 c1d1 f8f3 c4e2 f3h1 e2f1 h1f1
1913|M|c4f4|rnb1kr2/1p1n2bp/p7/4pNB1/5q2/2N5/P1P3PP/4RRK1 w q -|f5d6
1913|g|h6h4|r1b1r1k1/1p4p1/p3p1n1/3p1p2/3P1Pnq/2PBNRQ1/PP5p/R1B4K w - -|e3g4 h4g4 g3g4 f5g4 d3g6 g4f3 g6e8
1913|id|f7f5|r4rk1/2pN4/2p1p2q/p2pPp1p/3P2p1/2P3P1/PP2Q1PP/5RK1 w - f6|e5f6 f8f7 e2e6 a8d8 d7e5
1913|kc|f2f3|4r1k1/pp4pp/4q3/3p4/5P2/3Q1PNb/PP5P/3R2K1 b - -|e6b6 d3d4 e8e1 g1f2 e1d1 d4b6 a7b6
1913|m|e3e4|5bk1/1q6/3p2P1/4p1PK/1pP1Q1N1/1P6/2r5/2B3R1 b - -|c2h2 g4h2 b7e4
1913|vPq5|b5a7|8/n1PK1kpp/8/p7/8/1P5P/P7/8 w - -|a2a3 f7f6 b3b4 a5b4 a3b4 f6e5 b4b5 a7b5 c7c8q
1913|zafDrs3|d2e3|8/8/p1r5/3pkp2/1P2p1p1/R1P1K1P1/5P1P/8 b - -|c6c3 a3c3 d5d4 e3d2 d4c3 d2c3 e5d5
1913||b5a4|8/8/1P1k3p/5pp1/K7/6P1/7P/8 b - -|f5f4 b6b7 d6c7 g3f4 g5f4 b7b8q c7b8 a4b4 f4f3 b4c4 f3f2
1913||c8c3|3k4/4p3/p2p1rBp/q2P4/P3Q2P/1pr5/1P4P1/2K1R3 w - -|b2c3 a5c3 c1b1 c3c2 e4c2 b3c2 g6c2
1914|2|g8f7|rn3n2/1p2bqk1/2p4R/2Pp1QP1/3P1P2/2p5/P4P2/2K5 w - -|f5e5 e7f6 h6f6 b8d7 f6f7
1914|P|h4h5|8/8/6K1/1p5P/4k3/1P1p4/1PbR4/8 b - -|e4e3 g6f6 e3d2 h5h6 d2c1 h6h7 d3d2 h7h8q d2d1q
1914|e|b2c2|3r2k1/p3qpp1/1r2p3/3n4/2Q1N3/1P2P1P1/P1RP1P2/3R2K1 b - -|b6b4 c4c5 b4e4 c5e7 d5e7
1914|kD|e3h6|r4rk1/1pq2pp1/1npb1pQB/p7/3P2P1/1B5P/PPP2P2/R3K2R b KQ -|f8e8 e1f1 d6f8
1914|q1|g6g5|8/6kp/4p3/4P1p1/1p1K4/8/6PP/8 w - -|g2g4 g7f7 d4c4 b4b3 c4b3
1915|M2as|d7e5|2rq1r1k/6p1/pb2p2B/1p2n1NQ/1Pbpp3/P7/5PPP/R2R2K1 w - -|h6g7 h8g7 h5h7 g7f6 g5e4
1915|Mas|b3a5|1r4k1/p3Q1bp/r2p1np1/N7/2qB4/2P2P2/P5P1/KR1R4 b - -|c4a2 a1a2 a6a5
1915|M|a5c5|8/8/4kp2/2R1p3/P1P1B1P1/4nPK1/1r6/8 b - -|e3f1 g3h4 b2h2
1915|qD1|c4d3|8/8/8/5k2/pp3P2/3p1K2/PP6/8 w - -|f3e3 d3d2 e3d2 a4a3 b2b3 f5f4 d2d3
1916|7|h7g8|6k1/2Rrq3/1P4pp/4p3/p1R1Pp2/5P1P/6P1/6K1 w - -|b6b7 d7d1 g1h2
1916|MW|c6a5|1r1q1b1r/ppp1k1p1/3p3p/n2P4/5PP1/1Q6/PP6/R1B2RK1 w - -|b3e3 e7f7 e3e6
1916|Mas|h5g6|3r2k1/p4p2/Bp2p1PP/8/q7/6Q1/1P3r2/1KR4R b - -|f2b2 b1b2 d8d2 b2c3 a4d4 c3b3 d2b2 b3a3 d4b4
1916|M|g1h1|3r3k/q4Bp1/p3P2p/6p1/1Q3n2/P7/2P4P/4R2K b - -|a7a8 b4e4 a8e4 e1e4 d8d1 e4e1 d1e1
1916|afs|e2d2|5rk1/1p3q2/p1p4p/3p4/3Pp1pP/PP2PrP1/2RQ1PK1/5R2 b - -|f3g3 g2g3 f7f3 g3h2 f3h3 h2g1 g4g3 f2f3 e4f3
1916|mD|e5f7|r5k1/pp3N1p/2p2qp1/5b2/1n1p4/3P4/PPPQ3P/2KR3R b - -|b4a2 c1b1 f6f7 d2a5 f5e6
1917|cs|g7h6|r7/pp1q1k1p/2r1p2p/3pQp2/4nP1B/8/PP2R1P1/4R2K w - -|e2e4 d5e4 e5f6 f7g8 e1e3 d7g7 e3g3 g7g3 h4g3
1917|f|d5c3|b2rq1k1/p1p3p1/1p2p2p/5r2/3PQp2/2nB1N2/PP2RPPP/R5K1 w - -|e4e6 e8e6 e2e6
1917|mh|g7f7|6r1/pp3R2/2p1bp1k/3p1p1p/3P3P/2P2N1n/PP1N1Q2/6RK b - -|h3f2 h1h2 e6f7 g1g8 f7g8
1917|qhr5|b5b6|8/6p1/1P3p2/5P1p/2pkP2P/1nN5/4K1P1/8 b - -|d4c3 b6b7 b3d4 e2f2 d4c6 e4e5 f6e5
1917|vr|h7g6|6k1/3pp1r1/b5pQ/p7/1q2P3/1Pp4R/P1P2P1P/2K5 w - -|h6h8 g8f7 h3f3 f7e6 h8g7 b4a3 c1d1 a3d6 f3d3 a6d3 g7g6
1917|z1|g4h5|8/2p5/1p1p1k2/3P2pK/P1P5/7P/8/8 b - -|f6f5 h5h6 g5g4 h3g4 f5g4
1918|1|g7h6|8/8/7K/6pp/6k1/6P1/7P/8 b - -|h5h4 h6g6 h4h3 g6f6 g4f3 f6g5 f3g2 g5f4 g2h2 f4f3 h2g1 g3g4 h3h2
1918|3|a8d8|3r4/4kppp/p3p3/1p2P1PP/P1p5/2K5/1P1R4/8 w - -|d2d8 e7d8 a4b5 a6b5 c3b4 d8e7 b4b5 c4c3 b2c3 h7h6 g5h6
1918|D1|c5c4|8/7p/5k2/1p1K4/2pp4/1P5P/2P5/8 w - -|b3c4 d4d3 c2d3 b5b4 d5d4
1918|d|e3e4|r2r2k1/pp3ppp/2p1q3/3np3/nPQ1P3/P5P1/2PN1PKP/R1B2R2 b - -|d5e3 f2e3 d8d2 c1d2 e6c4
1918|q3|h3h4|2r5/4R3/5p2/1p1p1k2/2pP1P1P/4P1K1/PP6/8 b - -|b5b4 e3e4 d5e4
1919|7|f5g6|4r1k1/1p3p2/p1p2PPp/8/6QP/P3p1K1/1PP3P1/3r4 b - -|e3e2 g6f7 g8f7 g4h5 f7f6
1919|M2|e3f4|r1b1k2r/1ppn1pp1/p6p/3P4/1PB1Nb2/P5p1/2P4P/1K1RR3 w kq -|e4d6 e8f8 e1e8
1919|Mmks|e7c5|2q2rk1/rpp2ppp/p1n1p3/2b1B3/3nQ1N1/2N5/PR3PPP/1R4K1 w - -|g4f6 g7f6 e4g4 g8h8 e5f6
1919|f|d6b5|1k1r4/qppr2p1/p3ppp1/1n1p4/1R1P4/Q1R1P2P/PPP2PPB/2K5 w - -|b4b5 a6b5 h2c7 d7c7 a3a7 b8a7 c3c7
1919|pq|e5d6|2rqnrk1/1Q3pp1/1p1Bp2p/p1pp4/3P4/2P1P2P/PP1N1PP1/1RR3K1 b - -|e8d6 b7a6 c5c4 b2b3 c8a8 a6a8 d8a8
1919|xaP|d4b4|r7/7p/6pk/8/1Q6/4P1P1/3pqP1P/rR1R2K1 b - -|e2d1 b1d1 a1d1 g1g2 d1g1 g2g1 d2d1q
1919||f1g1|4r2k/p5p1/7p/8/1Q6/1P3PPq/P1P1r1RP/6RK b - -|e2g2 g1g2 e8e2 b4f8 h8h7 f8f5 h3f5
1920|Mas|a1f1|1R6/2p1kpr1/1b1p1p1p/p3pQ2/2B1P3/2PP3P/5PPK/5q2 w - -|b8e8 e7e8 c4b5 c7c6 b5c6 e8f8 f5c8 b6d8 c8d8
1920|Mr|f7g6|8/2pQ2pp/6k1/p7/1n1p3P/KP1P4/P1q2PP1/8 w - -|d7e6 g6h5 e6f5 g7g5 f5g5
1920|Ms|h7g6|8/2R3p1/q3pnkp/4B3/2bPp3/1r2P1PP/5PQK/2q5 w - -|g2e4 f6e4 c7g7 g6h5 g3g4 h5h4 e5g3 e4g3 f2g3
1920|MzP1|b2b3|5k1K/7P/1p6/p7/P7/1P6/8/8 b - -|f8f7 b3b4 a5b4 a4a5 b4b3 a5a6 b3b2 a6a7 b2b1q a7a8q b1b2
1920|gafs|f6d5|r3k2r/ppp1p1bp/3pN1p1/3nq3/1n6/2N1B3/PPP2PPP/R2QK2R w KQkq -|c3d5 b4d5 d1d5 e5d5 e6c7 e8d7 c7d5
1921|1|f6f5|8/8/p3k1p1/Pp1p1p1p/1P1P1K1P/5PP1/8/8 w - -|f4g5 e6f7 g5h6 f5f4 g3f4 f7f6 h6h7
1921|Ms|a4a3|r4rk1/5pp1/3p3p/3Pp3/1p2q3/p6Q/PP6/K5RR w - -|g1g7 g8g7 h3h6 g7g8 h6h8
1921|Ms|b7e4|r3r2k/p1Bp1R1p/1p6/8/4b3/6RP/P1n2PP1/6K1 w - -|f7f8 e8f8 c7e5 f8f6 e5f6
1921|c3|c8c2|6k1/3R1p2/5Pp1/pp5P/8/PK6/1Pr2r2/6R1 w - -|d7d8 g8h7 h5g6 f7g6 g1h1 f2h2 h1h2 c2h2 f6f7
1921|ec|f8h8|2q4r/1p3kbQ/p1b1p2R/8/P2P4/4P3/1P4PP/1B4K1 w - -|b1g6 f7f8 h7h8 g7h8 h6h8 f8g7 h8c8
1921|mkvrs|e6f5|4q1r1/4k3/3b1rp1/3p1pQ1/p1pPp1PN/1pP1P3/1P1K4/R6R w - -|h4f5 g6f5 h1h7 e7e6 g4f5 f6f5 h7h6 e6d7 g5f5
1922|cqD|c3c1|5rk1/pR6/2p4p/3p2p1/5RQ1/7P/q5P1/2r4K w - -|h1h2 c1h1 h2h1 a2a1 h1h2 a1e5 g2g3 f8f4 g3f4
1922|zD1|g7g6|8/7p/6p1/7P/5KPk/8/8/8 w - -|h5h6 g6g5 f4f5 h4g3 f5g5
1923|MasO|f6e4|r1r3k1/4bp1p/4p1p1/3pB3/pq1Nn2Q/1P2R3/P1P2PPP/5RK1 w - -|h4h7 g8h7 e3h3 e7h4 h3h4 h7g8 h4h8
1923|Mrs|d4f6|r1b1k2r/pp3p2/2P2Q2/8/N7/1P3pq1/P3PRB1/R5K1 b kq -|g3h2 g1f1 h2h1 g2h1 h8h1
1923|M|e6f6|8/5rk1/5R2/8/3PQ1p1/PP2P1qP/1B4P1/6K1 b - -|g3e1 f6f1 f7f1 g1h2 g4g3
1923|af|c4f4|4r3/1b3kpn/4p2p/1p2Pp2/p4q2/P1B2N1P/1P3QP1/3R3K w - -|d1d7 e8e7 d7e7 f7e7 f2c5 e7f7 c5c7 f7g6 c7b7
1923|ear|c3f3|6k1/5p1p/4p1p1/8/8/R4RP1/6rr/2N1K3 b - -|g2g1 f3f1 g1f1 e1f1 h2h1 f1e2 h1c1
1923|f|g8g7|2r5/ppb3kp/6p1/3Q1p2/1P3q2/P7/5PPP/5RK1 w - -|d5d7 g7f6 g2g3 c8d8 d7d8 c7d8 g3f4
1923|vd|e6b6|3nk2r/2R2p1p/1q6/5p2/p3pP2/8/P1P3PP/3Q3K w k -|d1d7 e8f8 d7d8 f8g7 c7f7 g7f7 d8b6
1923|zq1|f6e6|8/5p2/4k1p1/7p/4PK1P/8/5P2/8 w - -|f4g5 e6e5 f2f3 e5d4 g5f6
1924|4|e3f3|8/b7/P6p/5KpP/8/5k2/8/5B2 w - -|f5g6 f3f4 g6h6 f4f5 h6g7 g5g4 h5h6
1924|Mdr|f8a3|r1bqk2r/pp5p/2p1ppN1/3n3Q/2BP4/b1N5/P1P2PPP/4K2R w Kkq -|g6e5 e8e7 h5f7 e7d6 c3e4
1924|Mh|e5b2|rn3r1k/1pp2p1p/p4b1Q/8/4N1R1/3P4/Pq3PPP/R5K1 w - -|h6f8
1924|Ms|h7h6|5rk1/2p2pp1/p1p4p/6NQ/1r6/2b1q2P/P5P1/3R1R1K w - -|h5f7 f8f7 d1d8 e3e8 d8e8 f7f8 f1f8
1924|M|f8g8|rn4r1/pbppq1k1/1p2p1P1/4Pp1Q/8/2P1P3/PP3PP1/RN2K2R w KQ -|h5h6
1924|e3|e6a6|8/5k2/R7/p2K4/1p3r2/5P2/6P1/8 b - -|b4b3 a6a5 f4f5 d5c4 f5a5
1925|M2as|e3e4|r7/pp1Nkp1p/2p5/8/3PPP2/1Q3b2/PP3PrP/R4R1K b - -|g2g1 h1g1 a8g8
1925|Mc|e6d5|6rk/b4q1p/p1p2p2/3b4/1P2BP2/P1B3r1/2P3PQ/4R2K w - -|c3f6 g3g7 h2h7
1925|Mq1|h4h5|8/8/p1p3p1/P1P4P/2P5/5k2/5p2/5K2 b - -|g6g5 h5h6 g5g4 h6h7 g4g3 h7h8q g3g2
1925|k|d7d6|r1bq1bkr/ppp3pp/2np4/4p3/4N3/3P1Q2/PPP2PPP/RNB1K2R w KQ -|e4g5 d8f6 f3d5
1925|s|c6e5|r1bq1rk1/pp4pp/5b2/2ppn3/8/2PB4/PP3PPP/R1BQRNK1 w - -|e1e5 f6e5 d1h5 h7h6 h5e5
1926|MPr|f7f8|r4k2/1p5p/5Pp1/pP6/2Qpb1P1/4q3/5R1P/6K1 w - -|c4c5 f8g8 f6f7 g8g7 f7f8q a8f8 c5f8
1926|Ms|d6f4|2rr2k1/1bq2p2/p1n1pPn1/1pp4Q/4pb2/3P2P1/PPP2PK1/R6R w - -|h5h7 g8f8 h7h8 g6h8 h1h8
1926|Ms|e5d3|r4rk1/p4ppp/B3p3/2Rp4/1P6/PQ1NP1qP/3N2Pb/4RK1n b - -|g3f2 d3f2 h1g3
1926|M|c7b7|4q2k/BQ4bp/8/6p1/8/2P2P1P/P5P1/6K1 b - -|e8e1 g1h2 g7e5 f3f4 e5f4 g2g3 e1g3 h2h1 g3h2
1926|h|e4f5|8/4k3/6P1/p1n1PK2/8/1B6/8/8 b - -|c5b3 e5e6 b3d4 f5e5 d4e6
1926|if|c2c1|8/5k2/p2b1npQ/8/1p1q4/1P6/P4PPP/2R3K1 b - -|d6f4 h6h3 f4c1
1926|k|b4b2|r4rk1/pp1nbppp/2p1pn2/8/3P1B2/P1NQ1N1P/1qP2PP1/3RR1K1 w - -|d1b1 b2a3 b1a1 a3b4 e1b1
1927|5|g6h5|8/2p5/3p4/2nP2Pk/3KP2P/8/8/8 w - -|e4e5 c5a6 e5e6 c7c6 d5c6
1927|D6|g4h3|6k1/5qp1/8/7p/5Q1P/6PK/8/8 b - -|f7f4 g3f4 g8f7
1927|M|f6e7|r4k2/1pqnb2Q/p2p2p1/2pP4/2P3B1/7P/P4PP1/6K1 w - -|h7h8 f8f7 g4e6
1927|M|g3g7|5N1k/pp4R1/2p1Qp2/4pP2/1P6/7P/P5PK/2qr4 b - -|d1h1 h2g3 c1f4
1927|k|b4a5|1rbq1rk1/3pbppp/8/QBPn4/3P4/4P3/5PPP/RN2K1NR b KQ -|d8a5 a1a5 e7d8 a5a1 b8b5
1928|Madfs|c3b2|r1b4r/p3b1p1/5pBp/2p2P2/4k3/3R2RP/PpP3P1/6K1 w - -|g3e3 e4f4 g2g3 f4g5 h3h4 g5g4 e3e4 g4h3 g3g4 h3h4 g4g5 h4g5 d3g3
1928|Mas|d1d7|4r1k1/p1PQ1ppp/2p5/7q/6nP/1B4P1/PPP2P2/RN4K1 b - -|e8e1 g1g2 g4e3 g2h2 e1h1 h2h1 h5f3 h1g1 f3g2
1928|P|e2c4|8/5k2/4pp1p/P1p5/2B5/1p3P2/1qpQ1KPP/7R b - -|c2c1q d2b2 c1b2
1928|cs|c8b7|3r3r/pkqnp1b1/R1bpQ1p1/2p4p/4PP2/2PP2P1/1P4BP/2B2RK1 w - -|a6c6 c7c6 e4e5
1928|dP6|h2h3|8/8/4p3/P2p1kp1/2pP4/2Q1P2q/8/3K4 w - -|e3e4 f5g4 c3h3 g4h3 a5a6 g5g4 a6a7 g4g3 a7a8q
1928|g|c5e6|2kr4/pp4pp/2pqNn2/4R3/2P2PP1/3p3P/PP1QnPB1/1K6 b - -|e2f4 e6f4 d6e5
1928|iv|f7f2|1Q2R3/p5k1/1pq3p1/2p3Pp/2Pp2nP/1P4P1/P4r2/6K1 w - -|e8g8 g7f7 b8f8 f7e6 g8g6
1928|i|d4e5|r5qk/1pp2p1p/p4Pr1/4B2Q/1PP1b3/P5PP/5P2/3R1RK1 b - -|g6g5 h5h6 g5e5
1928|i|g4g7|r4r1k/p1p2pR1/2Pp1q1p/3P4/5p1P/3B1P2/P2Q1P1K/6R1 b - -|f6h4 h2g2 h8g7 d2c3 f7f6 g1h1 h4g5
1928|vafs|e1e4|3r4/7k/p5p1/1p2q1Bn/2p1R2Q/2P4P/PP4P1/6K1 b - -|d8d1 g1f2 e5f5 f2e3 d1d3 e3e2 f5e4 h4e4 h5g3 e2e1 g3e4
1928|z1|f5f6|8/8/5kp1/p7/P4P1p/5K1P/8/8 w - -|f3g4 f6e6 g4g5 e6f7 g5h4
1928||g3f4|8/8/8/6p1/1kP1KBP1/7p/8/8 b - -|g5f4 e4f3 b4c4 g4g5 c4d5 g5g6 d5e6 g6g7 e6f7 g7g8q f7g8
1929|Md|c3d2|8/2qk1p1p/3b1Bp1/1r1P1P2/p4P2/1b5B/3p3P/2R1R2K w - -|f5g6
1929|v|c5d4|r1b4r/pp2bk2/1qn1pp1p/3p2p1/2Pp4/2N1P1P1/PPQNB1PP/R3K2R w KQ -|e2h5 f7f8 c2g6 c6e5 g6e8 f8g7 e8e7
1930|D4|b4b5|5B2/8/p1P1K3/1k3p2/4bP2/8/8/8 w - -|c6c7 e4b7 e6d7
1930|D4|f8g8|6k1/3B1p2/6bP/pp6/2p3P1/2K5/5P2/8 w - -|d7b5 g8h7 g4g5
1930|Mxs|g7e5|7k/2q2p1P/1p2p1p1/p1prb1Q1/P5P1/1PB5/5PK1/7R w - -|g5f6 e5f6 c3f6
1930|g|e6g5|6rk/1p3Qpp/p1b5/q4pN1/3p4/6P1/1P5P/4RRK1 b - -|a5d2 g5f3 c6f3 f1f3 d2e1
1931|M|e5d4|1kr4r/5pp1/Q2n3p/p4P2/Pp1p2PP/2q2B2/4K3/4N2R w - -|a6b6 d6b7 b6b7
1931|kfrs|g2g3|r4k1r/pp3p2/2p4q/4Q1n1/2P1P3/P4PPp/1P1N4/R2R2K1 b - -|g5f3 d2f3 h6e3 g1f1 e3f3
1931|r|f6f5|2R4R/3np1k1/p2r4/1p1P1pr1/8/P4Bp1/6P1/6K1 w - -|c8g8 g7f6 h8h6 f6e5 h6d6 g5g8 d6d7
1931|s|b5f5|2kr3r/pp3Qpp/2p1p3/P4q2/8/2RP4/5PPP/2R3K1 w - -|c3c6 b7c6 c1c6 c8b8 f7c7 b8a8 c6a6 f5c5 c7c5
1932|D|g8e7|r1b1kb1r/ppq1nppp/4p3/3pP3/3Q4/2N2N2/PPP2PPP/R3KB1R w KQkq -|c3b5 c7a5 b2b4 e7c6 b4a5
1932|MacsO|e4e6|1r6/p5Pk/2p1Q2P/q4r2/2pP4/1Pb5/P1P2P2/1K1R3R b - -|a5a2 b1a2 f5a5 a2b1 a5a1
1932|Mdr|h8a8|Q7/pp2kpp1/2p5/2P3q1/3P3n/P3P3/1P3Rb1/1BR3K1 b - -|h4f3 f2f3 g2f3 g1f1 g5g2 f1e1 g2e2
1932|Mr|f4f2|rn2kb1r/pQp3pp/4p3/8/6P1/7P/2P2q2/1K2R3 w kq -|b7c8 e8e7 c8e6 e7d8 e6e8
1932|MvsB|h7h5|2kr1r2/1p1np3/p3Rbp1/3p3p/8/6B1/PPP1BPPP/R5K1 w - -|e6c6 b7c6 e2a6
1932|s|a4a5|b1rr2k1/pq3ppp/1pn1pn2/PNp5/2P5/1NQP2P1/4PPBP/R4RK1 b - -|c6d4 g2b7 d4e2
1933|Mf|h1h4|r4r1k/ppp3pp/5q2/3Bn3/4Q2R/2P1P3/PP2K3/RNB5 b - -|f6f1 e2d2 f8f2
1933|M|e3f4|2kr1b2/1p2pp2/3p4/6P1/1PP1KBq1/2NP1R2/4P3/1R1Q4 b - -|g4e6 e4d4 f8g7 f4e5 e6e5
1933|e|d4f6|r1b1kb1r/pp2pp1p/2nB1Qp1/1q6/8/2N1PN2/PPP2PPP/R3K2R b KQkq -|b5b2 f6h8 b2a1 e1d2 a1h1
1933|i|a7b7|1r3r1k/1R4p1/Rp1q3p/1P2pp2/2Pp4/3P1QP1/5PKP/8 b - -|e5e4 d3e4 b8b7
1934|Ma6|d3d4|8/2p3p1/1p2p1kp/1P6/2PKP3/q6P/4Q1P1/8 b - -|e6e5 d4e5 a3d6
1934|Mas|d4d3|5rk1/6p1/3b2P1/r7/P3qPQR/1P1p3P/8/5RK1 w - -|h4h8 g8h8 g4h4 a5h5 h4h5 h8g8 h5h7
1934|M|a2f2|8/5p2/2pBk3/pp1bP1p1/4N1Pn/6KP/5r2/8 w - -|e4c5
1934|acfr|b8d7|r5kr/1p1n2q1/p2P2Rp/2p1p3/7p/2NB3P/PPP3P1/5RK1 w - -|d3c4 g8h7 g6g7 h7g7 f1f7 g7g6 f7d7
1934|c|d7c5|2k1rr2/1p4b1/p2qp3/2np2pp/P4p2/BPNQ3P/2P3P1/4RRK1 w - -|c3e4 c5e4 a3d6
1934||a1c3|r4r1k/pp5p/1np1Q1p1/3p1pNP/1q6/2bB2P1/P1P2P2/2K1R2R w - -|h5g6 b4b2 c1d1 b2a1 d1e2 a1e1 h1e1
1935|M|e4f2|6k1/1p4pp/6n1/p2p4/B2q4/2r5/P1P1QnPP/R5K1 w - -|e2e6 g8h8 e6e8 g6f8 e8f8
1935|aP7|f5f7|3Rr2k/4Pqp1/p6p/8/8/P5P1/3R2KP/8 w - -|d8e8 h8h7 e8h8 h7h8 d2d8 h8h7 e7e8q
1935|i|g2f3|r3k2r/ppp2pbp/5np1/3p4/3Pq3/BP3P2/P1P1P2P/RN1QKB1R b KQkq -|e4h4 e1d2 h4d4
1935|va|c3d2|8/1p6/p1p3P1/5n2/8/Q2q4/2rk4/K5R1 w - -|g1d1 d2d1 a3d3
1935||c4e5|r6r/pp2kppp/1q3n2/3pn1Q1/8/2R2PP1/1PP2P1P/4R1K1 w - -|g5e5 e7f8 e5e7 f8g8 c3c7 b6c7 e7c7
1936|D1|a5a4|8/5pp1/3kp2p/1P6/p1K2P2/7P/5P2/8 w - -|c4b4 e6e5 f4e5 d6e5 b4a4 e5d6 a4a5 d6c7 a5a6 c7b8 a6b6
1936|D|e4e2|6k1/1pp3p1/3p3p/1PbP4/5Rq1/2Q3P1/1B2r1KP/8 w - -|g2f1 e2f2 f4f2 c5f2 f1f2
1936|Pr1|h5h4|8/1k6/1P1p4/P7/1K5p/8/8/8 w - -|b4b5 h4h3 a5a6 b7b8 b5c6 h3h2 a6a7 b8a8 b6b7 a8a7 c6c7 a7a6 b7b8q
1936|dD3|f5f4|5k2/4r2p/pp1p2p1/3Pp3/2P1RrPP/1P2R2K/P7/8 w - -|e4f4 e5f4 e3e7 f8e7 g4g5
1936|f|c7d6|5r2/6k1/1p1p1r2/1P4N1/6P1/2P4R/6PK/8 w - -|g5h7 f8g8 h7f6
1936|i|a1e1|2kr1r2/p1pq3p/2pbR2Q/8/3p4/8/PPPN1PPP/4R1K1 b - -|d6f4 h6h3 f4d2
1936|i|a6a7|2r3k1/R4pbp/1p6/1q1Pp2p/4P3/1P2BP2/2r3PP/4QRK1 b - -|c2e2 e1h4 e2e3
1937|Mrs|d8c7|1r5r/2k2ppp/Q7/1Bp1n3/1qP4n/8/PP3PPP/1K1R4 w - -|d1d7 e5d7 a6c6 c7d8 c6d7
1937|cPq|f5e4|1k1r4/pp3Pp1/3p2P1/2p5/2n1pP2/8/PP6/1K4R1 w - -|f4f5 c4e5 f5f6 g7f6 g6g7 e5f7 g7g8q d8g8 g1g8 b8c7 g8g7
1937|hD|c6f3|r5k1/p1p1b1pp/1p2p3/4r3/8/P1N2b1B/1PPK3P/3RR3 w - -|e1e5 a8d8 d2c1
1937|p|d1d3|1r3r1k/4p2p/p2p4/1p1QpPp1/n1PnPbP1/P2R3P/6B1/1R5K b - -|a4b6 d5d4 e5d4
1937|qD5|c1b3|8/8/1pk5/5K2/7P/1n6/8/8 w - -|h4h5 b3d4 f5f6 c6d5 h5h6 b6b5 h6h7
1938|MPL3|c6c8|2R5/8/1P6/3p1k2/3P2pK/2P5/5pr1/8 b - -|g2h2 h4g3 f2f1n
1938|d|c5d6|8/8/3k4/r4pK1/1R5P/1pB3P1/8/3b4 w - -|b4b6 d6d7 c3a5
1938|f|f2e3|3r2k1/ppp2ppp/8/8/7q/1B2PP2/PPQ1K3/6R1 b - -|h4h2 e2f1 d8d2 b3f7 g8h8 c2d2 h2d2
1938|pq|c2a1|r4rk1/5pp1/B3pn1p/p2p4/3P1B2/4P2P/1P1N1PP1/n3R1K1 w - -|a6d3 a1c2 d3c2
1938|q5|g2h4|8/6p1/p7/3p4/PP2p2n/4P1k1/1P2K3/8 w - -|b4b5 a6b5 a4a5 h4f3 a5a6 d5d4 a6a7
1938|s5|b3c4|8/5p1p/6p1/3NPP2/n1k3P1/8/1p5P/1K6 w - -|e5e6 f7e6 f5e6 c4d5 e6e7
1938|zq5|e7c6|8/8/2n1k1p1/4p1Pp/2N1K2P/8/5P2/8 w - -|f2f3 c6e7 c4e5 e7f5 e5g6
1939|aqs|e3e4|2kr3r/1p3n2/pP3pp1/2N1pq2/4P1p1/3P2P1/2P2PKP/R2Q1R2 b - -|h8h2 g2h2 f5h5 h2g1 d8h8 d1g4 h5g4
1939|c|h1e1|1k2r3/1pp2p2/p2brq1p/6p1/3P4/2N2B2/PPPQ1PPP/2KRR3 b - -|d6f4 e1e3 e6e3 f2e3 f4e3 d2e3 e8e3
1939|mc|b7e4|r3r1k1/2q2ppp/1p1p4/p1p2P2/4bBQ1/3B4/PPP3PP/R5K1 w - -|f4h6 f7f6 d3e4
1939|q|a8b8|1r1q1rk1/4bppp/b3p3/p7/3BQ3/1BP5/PP3PPP/RN4K1 w - -|b3c2 g7g6 e4e5 e7f6 e5f6 d8f6 d4f6
1939|va|h5f3|2r3k1/1Q2pp2/4b2p/1R1p2p1/2q5/5B2/5PK1/5R2 b - -|e6h3 g2h3 c4f1
1939|xr|g5f6|7Q/2p2p2/p3bqk1/8/2p4P/2P3P1/P2r1P2/4R1K1 w - -|h4h5 g6f5 g3g4 f5g5 e1e5 f6e5 h8e5
1939|zD1|d4e5|8/5k2/8/p3P3/P1p5/2P5/1K6/8 b - -|f7e6 b2c1 e6e5 c1d2 e5f4 d2e2 f4e4
1939|zq5|d8c6|8/8/2n1k1p1/p1P1p3/4K1NP/P7/8/8 w - -|a3a4 c6d4 g4e5
1939||c3b4|3r4/1p3ppp/4pk2/8/1KP2P2/p7/6PP/5B1R b - -|a3a2 f1e2 d8d2 e2f3 d2b2 b4a3 b2b1 a3a2 b1h1
1940|MsO|g2g3|r5k1/pb1n2pp/1p2p2r/5p2/2PN3q/1P3BP1/PBQ2P2/R3R1K1 b - -|h4h1 f3h1 h6h1
1940|Mxs|g5h4|r2qb2k/p3b1rp/1pppQp1N/4p3/4P2p/3P1P2/PPP2P1P/2KR2R1 w - -|e6g8 g7g8 g1g8
1940|M|g7f6|r2qkb1r/pp1bn2p/n4p2/1N1Np3/P1PpP3/8/1P3PPP/R2QKB1R w KQkq -|b5d6
1940|f|b2a2|8/5Rpk/8/3Pp1Q1/5PpP/2pq4/K7/8 b - -|d3d5 a2a3 d5f7
1940|m|f4e6|5rk1/p4p1p/3bNQp1/2pp4/3P4/2q2P2/P2n2PP/R2R2K1 b - -|c3e3 g1h1 f7e6
1940|vD1|c5c4|8/p7/4k3/1p2p2p/2p1Pp1P/P2K1P2/1PP5/8 w - -|d3c3 a7a5 a3a4 e6d6 a4b5 d6c5 b5b6 c5b6 c3c4
1940|xc|a6d6|8/p5p1/3rpk2/8/1P3P2/8/1PQp4/1K1Rq3 w - -|c2c3 e6e5 d1e1 d2e1r c3e1
1941|h|d2c2|4r2k/1p4pp/pQ6/8/3P1q2/P6P/1PK1B1P1/R7 b - -|e8e2 c2b3 f4f7
1941|i|f8e8|r3r1k1/p3ppbp/2p3p1/8/Q3P3/B5N1/b2q1PPP/2R2RK1 w - -|c1c2 d2d3 c2a2
1942|3|h6h5|8/r5k1/p1R3p1/P4p1p/5P2/6KP/6P1/8 w - -|g3h4 g7h6 g2g4 h5g4 h3g4 h6g7 g4f5
1942|4|c3d2|8/8/3pB3/3P4/2P2kpp/8/3K4/8 b - -|h4h3 c4c5 h3h2
1942|7|e5g5|2k5/pp6/2p3q1/3R2Rp/8/8/PP5P/K7 b - -|g6c2 g5g8 c8c7 d5d7 c7d7
1942|Md|f8e7|2rrn3/1bp1kpp1/pp5p/3PBB2/2P3P1/P6P/5K2/4R3 w - -|e5g7 e7d6 g7f8
1942|Ms|c2e2|r3b1k1/1R3p1p/3p2pB/p2Pb3/3pP1PP/3P4/q3rQ2/5RK1 w - -|b7f7 e8f7 f2f7 g8h8 f7f8 a8f8 f1f8
1942|af|e1f1|5r1k/4p2p/p1p1QNp1/2p5/2P5/1P3q2/P6P/5RK1 b - -|f3f1 g1f1 f8f6 e6f6 e7f6
1942|fs|d4f6|r4rk1/pp4p1/3p1B1p/2p2N2/5Pn1/2P4Q/Pq4PP/R3R1K1 b - -|b2f2 g1h1 f2e1 a1e1 g4f2 h1g1 f2h3
1942|kP|d2f1|5rk1/p6p/8/2PP4/PP6/4K2p/5rpP/R4NR1 b - -|f2f1 d5d6 f1a1 g1a1 f8f1 a1f1 g2f1q
1942|q3|h6h5|8/1R3pk1/p3p1p1/7p/8/7P/rp3RPK/1r6 w - -|f2f7 g7h6 h3h4 b1h1 h2h1
1942||c4c1|1Q6/R4p1p/p1rpqkp1/4p3/4P3/5PP1/P6P/2rR3K w - -|b8h8 f6g5 h2h4 g5h6 h8f8 h6h5 g3g4 h5h4 f8h6
1943|D|d1c2|8/8/p7/n1pPBp2/2P1kP2/8/2K5/8 b - -|a5c4 d5d6 c4b6
1943|MxsR|f8f7|3r2k1/pR3r1p/5ppQ/b7/3PN3/6P1/q4P1P/3R2K1 w - -|e4f6 g8h8 h6h7 f7h7 b7h7
1943|c|e7e6|1rrq2k1/p2b1p2/3ppbpQ/8/1p1NP3/1B5P/PPP3P1/3R1RK1 w - -|d4e6 d7e6 b3e6 f7e6 h6g6 f6g7 f1f7
1943|r|a8a7|4k2r/r4n2/1p1ppQ1p/p4p2/3P3B/5q2/P1P2PRP/7K w k -|f6e6 e8f8 e6c8 f7d8 c8d8 f8f7 d8f6
1944|3|b3h3|8/5p2/5p2/5P2/5KPk/7r/8/7R w - -|h1h3 h4h3 g4g5 f6g5 f4g5 h3g3 f5f6
1944|fr|h4h5|4r3/ppp2k1p/6p1/5p1P/8/3P1P2/2n3Q1/1qBR1KR1 b - -|c2e3 c1e3 b1d1 f1f2 d1c2 f2g3 c2g2 g3g2 e8e3
1944|gf|d1d4|2r2rk1/p2qbpp1/7p/7n/2BR1B2/4PP1P/PP2QPK1/R7 b - -|d7d4 e3d4 h5f4 g2f1 f4e2
1944|h|a8a5|4rk2/5p2/1qp2n2/r5Q1/p5P1/7P/7N/5R1K w - -|g5f6 b6b3 f6h8 f8e7 f1e1
1944|m|b4a4|8/ppQ2pkp/q5p1/8/r7/3r3P/5PP1/R3R1K1 w - -|c7e5 g7h6 a1a4 a6a4 e1e4 a4e4 e5e4 d3d1 g1h2
1945|M|d3d4|2k4r/ppp2ppp/8/4Nq2/1bPKP3/8/P1Q3PP/1RB2B1R b - -|h8d8 e5d7 d8d7 d4e3 b4c5 e3e2 f5f2
1945|a|d5d2|6k1/5p1p/p3p1pP/1p6/7R/4Q1P1/PPrq1P1K/8 w - -|h4d4 d2f2 e3f2 c2f2 h2g1 g8f8 g1f2
1945|k|c5c4|r3b1k1/pR3rpp/8/3pQ3/2q5/2P2P2/P1P3PP/1R5K w - -|b7f7 e8f7 b1b8 c4c8 b8c8
1945|zD3|c5b6|1r6/5p2/1k4p1/p2pPpP1/2p2P2/K1P1P3/R7/8 w - -|a2b2 b6c7 b2b8 c7b8 a3a4 b8c7 a4a5 c7c6 a5a6
1946|Md|h1g1|r2k3r/p1p2pp1/1p6/1BpP3p/5b2/2P1R2q/PP3P2/R1BQ2K1 b - -|f4h2 g1h1 h2g3 h1g1 h3h2 g1f1 h2f2
1946|e|e7f7|r3r1k1/ppp2qp1/3p1b1p/3P4/6Q1/2BB1P2/PP3P1P/4R1K1 w - -|e1e8 a8e8 d3g6 f7d5 g6e8
1946|fD|g4f5|2kr2nr/2p5/p4p2/2bP1q2/P7/2NKP3/1Q5p/RR5B w - -|h1e4 f5e5 b2b7 c8d7 b7c6 d7e7 c6c5
1946|i|e1d1|2b5/2P1Q3/3pNnkr/3P1p2/5Pp1/4q1P1/R1R4P/3K4 b - -|e3g1 d1d2 h6h2
1946||b3d3|3r3k/pp4p1/5r1p/2q5/3RRp2/3Q1P1P/6P1/5NK1 b - -|f6d6 d3c4 c5b6 c4b4 d6d4 b4b6 a7b6
1946||d1d4|7k/p1p2prp/1p3p2/3Pbb2/2PR3P/1B2Q1Pq/P1P2P2/4R1K1 b - -|e5g3 e3e8 g7g8 e8g8 h8g8 e1e8 g8g7 f2g3 h3g3
1947|D1|b3b4|8/1pp5/3p4/3P4/1PP3kp/8/6KP/8 b - -|h4h3 g2f2 g4f4
1947|Mvs|d4b2|3r1rk1/pp3ppp/2b1p3/7Q/2P5/1P4N1/Pq4PP/3R1R1K w - -|h5f7 f8f7 d1d8 c6e8 d8e8 f7f8 f1f8
1947|ecr|b7c8|r1bq1k1r/p3nP1p/1p1pQ1p1/2p1b1B1/4P3/P1P5/1P3PPP/RN2R1K1 w - -|g5h6 e5g7 e6f6 g7h6 f6h8 f8f7 h8d8
1948|D5|f7g7|8/1p4k1/6P1/4pK1P/p7/5P2/1n6/8 w - -|h5h6 g7h6 f5f6 b2c4 g6g7 h6h7 f6f7 c4d6 f7f8
1948|Mas|c1b2|r3k3/1pp2p1p/1b1pb1r1/pP6/P1P1PRpq/8/1B1N2PP/R2QN2K b q -|h4h2 h1h2 g4g3 h2h1 g6h6 d1h5 h6h5 f4h4 h5h4
1948|Ms|e3f1|2r4r/7k/p2R2p1/1pp2p2/2P2N2/1P4qP/PQ2P3/5n1K w - -|d6d7 h7h6 b2g7 h6g5 f4e6 g5h5 g7h7 h8h7 d7h7
1948|Pq3|e7f6|7R/5p2/4pk1P/1p6/5PK1/pr4P1/8/8 w - -|h8g8 b3b2 h6h7 b2h2 h7h8q h2h8 g8h8 b5b4 h8a8
1948|q1|g4g5|8/8/p7/1p1k2P1/2p5/8/PP5P/7K b - -|b5b4 g5g6 d5e6 h1g2 c4c3 b2c3 b4c3 g2f3 c3c2
1948|z3|d6e6|8/4k3/4r1p1/4R1P1/4K3/8/8/8 w - -|e4d5 e6e5 d5e5
1949|Mvas|a1f1|5rk1/p5p1/2p4p/7q/3P2n1/N1P3Q1/P5P1/5RK1 b - -|h5h1 g1h1 f8f1
1949|Mxs|c5d3|1k3b1r/1pr1pp2/pN1p1p2/3P3p/5P2/3nN2Q/q5PP/1RR4K w - -|h3c8 c7c8 c1c8 b8a7 c8a8
1949|ers|c7c6|5r1r/Q4pqp/2k5/8/4P3/2PP4/P1PK4/5R2 w - -|f1f6 g7f6 a7a6 c6d7 a6f6
1949|g|f1f2|r4rk1/1pp2pp1/pbb4p/3qP2n/3P2P1/7P/PPB1NR1K/R1BQ4 b - -|b6d4 e2d4 d5e5 c1f4 h5f4 d4c6 b7c6
1949|m|d5e6|3rr1k1/pp2qpp1/4B1p1/8/1b3B2/1P4P1/2QR1P1P/4R1K1 b - -|b4d2 f4d2 f7e6
1950|D6|d3c4|8/4kpp1/7p/2P5/pPK5/P6q/2Q2P2/8 b - -|h3b3 c2b3 a4b3 c4b3 h6h5
1950|M2O|g1h1|r5k1/ppN2ppp/8/3b1pN1/3P1Pn1/6P1/PPP3r1/R4R1K b - -|g2h2 h1g1 h2h1
1950|r3|h4e4|8/8/8/6p1/4R3/3P1k1K/4r3/8 b - -|e2e4 d3e4 g5g4 h3h2 f3f2 e4e5 g4g3
1950|z1|g5f6|8/8/5k2/2p1p3/p2pP3/P2P2K1/2P5/8 w - -|g3h4 f6g6 h4g4 c5c4 d3c4
1951|5|e3d4|8/8/5k2/6pp/3KP2P/5N2/6n1/8 b - -|g5g4 f3e5 g2h4
1951|M2|d8d5|Q7/5p1k/6pp/3R4/3bn3/4r2P/6P1/R5K1 b - -|e3e1 g1h2 d4g1 h2h1 e4f2
1951|as|c8d7|5rk1/1pqb1ppp/1nn1p3/1Q6/8/1PP2N2/2BP1PPP/R5K1 w - -|c2h7 g8h7 b5h5 h7g8 f3g5 f8e8 h5f7
1951|h|d5d6|1Rb3k1/4q1pp/3RPr2/5BQ1/p2P2PP/P1r5/5P2/6K1 b - -|e7d6 e6e7 d6e7
1951|i|f2f4|6k1/1pp2pb1/5qpp/2pP4/2P2PP1/pP5P/P2Q4/2K1R3 b - -|f6a1 c1c2 a1a2
1951||a6c5|r3r2k/pQ2b1pp/4q3/2nNpR2/8/4P1P1/PP2P2P/5RK1 w - -|b7e7 e6d5 f5f8 e8f8 f1f8 a8f8 e7f8 d5g8 f8c5
1952|D4|g6g5|6B1/8/3k4/3Pb1K1/7p/8/8/8 b - -|h4h3 g8h7 d6d5 h7d3 h3h2 d3a6 d5c6
1952|Mas|a3d6|r5k1/1p2Qpb1/3B2pp/3P1b2/8/4PN2/4qPPP/5RK1 b - -|e2f1 g1f1 f5d3 f1e1 g7c3 e1d1 a8a1
1952|Mas|e7c5|b2rnrk1/2q2p1p/p6Q/1pbp1pP1/3B1P2/P1N2R2/1PP4P/3R2K1 w - -|h6h7 g8h7 f3h3 h7g6 h3h6
1952|Mc|d7e8|r3bk2/6p1/p2q1bQP/1p2p1p1/4P3/P5P1/8/5R1K w - -|g6g7
1952|M|a8d8|3r4/pb6/1p2R2p/6rk/6p1/6QP/PPP3P1/2KN2q1 w - -|h3g4 g5g4 g3h3 h5g5 h3h6 g5f5 h6f6
1952|M|b4b6|r6r/pp1K1kp1/1qp1p1b1/3n2B1/3P3P/1B6/P3QP2/3R3R w - -|e2e6 f7f8 g5e7 d5e7 e6e7
1953|1|h2h4|8/p7/1p6/3pk3/4PpKP/5P2/PPP5/8 b - -|d5e4 h4h5 e4e3 h5h6 e5f6 g4f4 e3e2
1953|MPr|e8d8|3k4/1p1P2pp/4Bpn1/p1B1n3/4K3/7P/6r1/8 w - -|c5b6 d8e7 d7d8q e7e6 d8d5 e6e7 b6c5 e7e8 d5e6 g6e7 e6e7
1953|M|b1a2|6r1/2pQ1p2/1kP5/2q5/8/1P3B1P/K1P2PP1/3R4 b - -|c5c2 a2a3 g8a8 a3b4 c2c5
1953|d|f8f6|2kr4/8/p1q1pQ1p/1pp2p2/3pNP1n/2PP4/PP5P/R1B2R1K b - -|f5e4 f6h4 e4e3 h1g1 d8g8 h4g3 g8g3 h2g3 e3e2
1953|fh|e5f4|1rbr3k/5p1p/p6q/1p1N2b1/3nBp1P/4Q1P1/PPP5/1K1R3R w - -|e3d4 g5f6 d4f6 h6f6 d5f6
1954|MaP|a5e1|1R6/1P2ppkp/5bp1/4n3/4Q3/4B2P/4BPPK/q3q3 w - -|b8g8 g7g8 b7b8q g8g7 e3h6 g7h6 b8f8 f6g7 e4h4
1954|f|h1h7|2r1k2r/p2q1ppR/4p3/n2p4/1b1P4/2N1P1P1/1PQ2PP1/R3KB2 b Qk -|h8h7 c2h7 c8c3 b2c3 b4c3 e1d1 c3a1
1954|h|d5d6|1k1r4/p1p5/1r1P4/2Q2q1p/2P5/8/PP1R1P2/K2R4 b - -|f5c5 d6c7 b8c7
1954|pq|g6h5|r1b2rk1/ppp2ppp/2nb4/4p2q/2P5/3P1NPP/PP2BP1K/R1BQ1R2 w - -|f3h4 h5h4 g3h4
1955|g|c4e5|2kr1b1r/pppnqp2/2p4p/4N1pb/4P3/3P1NBP/PPP2PP1/R2Q1RK1 b - -|d7e5 g3e5 h5f3 d1f3 e7e5
1955|i6|e8b8|1Q6/4K1k1/6p1/5qP1/5P2/8/8/8 b - -|f5f7 e7d8 f7f8 d8c7 f8f4
1955|r|e8d7|r7/pp1k2p1/4N1Q1/3p4/3P3r/P3qp2/1P3R2/6K1 w - -|e6c5 d7d8 g6d6 d8e8 d6d7 e8f8 c5e6 e3e6 d7e6
1956|M|f6f5|1r2r3/1p4R1/p2p3p/2nN1p1k/P1P5/KP6/1B6/8 w - -|d5f4 h5h4 b2f6
1956|Pq3|b6c6|8/8/2k1P1p1/1p1p1pPp/1P1P4/3R3K/1r6/8 w - -|d3e3 f5f4 e6e7 f4e3 e7e8q
1957|4|e6f5|8/8/3k4/5BK1/1p5p/8/8/8 b - -|d6e5 g5g4 h4h3
1957|M2asO|f6g6|r1b1k2r/ppp2p1p/4p1q1/4b3/2B5/3Q4/P1PB1PPP/3R1RK1 w kq -|d3d8 e8d8 d2g5 d8e8 d1d8
1957|M2|g5d8|r1bB1rk1/pppp1p1p/1b6/4P3/2Bn2n1/5N1P/PPP3P1/RN1Q1RK1 b - -|d4e2 g1h1 e2g3
1958|Md|f3e5|r6k/p3RQp1/1p5p/2p1nN2/3p1q2/P2B4/1P4rP/1K6 w - -|e7e8 a8e8 f7e8 h8h7 f5e7 g7g6 e8g8
1958|d|a7b6|8/3r1kb1/pq1rp3/5ppp/3P3P/1Q3P2/P3RBP1/4R1K1 w - -|b3b6 d6b6 d4d5 d7d5 f2b6
1958|fD|a2e6|6k1/p1r3p1/1p2q2p/1P2Pr2/P4PR1/3Q1K1P/8/2b3R1 w - -|d3d8 g8h7 d8c7 e6d5 f3g3 c1f4 g4f4 f5f4 g3f4 d5d4 f4f5
1958|p|f6d7|3r1rk1/1b1nbppp/p3p3/1p1qB3/P1pP4/2P5/1PBNQ1PP/4RR1K w - -|c2e4 d7e5 e4d5
1959|3|d5d4|8/8/6R1/1pr1k2P/3p2K1/8/6P1/8 w - -|g6g5 e5d6 g5c5 d6c5 h5h6 d4d3 g4f3 d3d2 f3e2 d2d1q e2d1
1959|M|b4a4|7k/p2p1p2/1p2pP2/7p/K2B4/6r1/P4Rb1/R7 b - -|g2c6 a4b4 a7a5 b4c4 d7d5
1959|P3|a5a6|4R3/p7/P1P5/1K3p2/1P3k2/4p3/2r5/8 b - -|e3e2 c6c7 f4f3 c7c8q c2c8 e8c8 e2e1q
1959|Pr3|h8h7|8/7R/8/8/6p1/5pkp/8/5K2 b - -|g3h2 h7g7 g4g3 g7g8 g3g2 f1f2 h2h1 g8g6 h3h2 f2f3 g2g1q
1959|gd|f6d5|r1br2k1/1p2bpp1/pqn1p2p/3n4/P6B/2NB1N2/1P2QPPP/2R2RK1 w - -|c3d5 d8d5 c1c6 b7c6 h4e7
1959||e6d5|6k1/p4ppp/1p6/3pB3/1b4R1/7P/r1r3P1/5RK1 w - -|g4g7 g8f8 f1f7 f8e8 f7b7 c2g2 g7g2
1960|Mr3|h7g8|6k1/1R6/7P/4p1K1/8/p5P1/8/6r1 w - -|h6h7 g8h8 g5h6 g1h1 h6g6 h1d1 b7b8 d1d8 b8d8
1960|M|b3b4|r3k2r/p1p3pp/1p2p3/8/1K6/5Q2/PPq2PPP/4RB1R b kq -|a7a5 b4a3 c2c5 a3b3 a5a4
1960|z1|d3c3|8/8/7p/p2kp1p1/P5P1/2K2P1P/8/8 b - -|d5c5 c3d3 c5b4 d3e4 b4a4
1961|3|e6e5|8/8/3k1r1p/1R2p1p1/6P1/4P1K1/5P2/8 w - -|b5b6 d6e7 b6f6 e7f6 g3f3 f6e7 f3e4 e7d6 e4f5
1961|M|a8c8|2r5/2qnRQ1p/p5pk/5p2/3P4/7P/P4PP1/3K4 w - -|f7h7 h6g5 h3h4 g5f4 h7h6 g6g5 h6g5
1961|e6|f5g4|8/8/1Q5p/4q1pk/p5p1/5P1P/8/6K1 w - -|h3g4 h5h4 b6h6 h4g3 h6h2 g3f3 h2e5
1961|g|e6g5|1k5r/2p1q3/1p6/pP1p1QN1/P3r3/6Pp/5R1P/6RK b - -|e4e5 f5f6 e7f6 f2f6 e5g5
1961|k|c7c5|1n1r3r/1k1q1p2/1p1p1b2/1Pp1p3/Q1P1P3/3P1NPp/5P1P/R4RK1 w - c6|a4a8 b7c8 a1a7 d7a7 a8a7
1961|x|d6f6|5r1k/1Q6/5qnP/2p1p1R1/2P2p2/8/8/2K5 w - -|g5f5 f8f7 b7f7 f6f7 f5f7
1961||e5f6|8/8/5Qk1/1p5p/2p2P2/2P4P/7K/8 b - -|g6f6 h2g2 b5b4 c3b4 c4c3 g2f3 c3c2
1962|M|a5a1|r1b1kb1r/1p1pnppp/4p3/1N6/1P2P3/4B3/2P2PPP/q2QKB1R w Kkq -|b5d6 e8d8 e3b6
1962|cr|e2f3|r1b1r1k1/ppp2ppp/8/4b3/8/1PN1PQq1/PBPP2B1/R4RK1 b - -|g3h2 g1f2 h2h4 f2e2 c8g4
1962|dP|h4h5|3r4/8/5k2/2Rn3P/8/PPpB4/2P2p2/2K5 b - -|d5e3 c5c3 d8d3 c3d3 f2f1q
1962|vD5|e4f6|8/8/5N1p/3k3P/2p2P2/3n1K2/8/8 b - -|d5d4 f6e4 d3e1 f3e2 d4e4
1963|Mr|a8d8|3rkn1r/ppq3p1/2p1p1P1/4P3/1bP2Q1P/4B3/PP6/1K1R1R2 w k -|f4f7 c7f7 g6f7 e8e7 e3g5
1963|Mvas|f7g6|1rb2rk1/2p3p1/2n1p1q1/1p4N1/p6Q/P3P3/1PP3PP/2KR1R2 w - -|h4h8 g8h8 f1f8
1963|gvc|d3c2|r3r1k1/p4p1p/bnpQ2p1/8/qPPR4/5N2/PKB2PPP/7R b - -|e8e2 f3d2 e2d2 d4d2 b6c4
1963|m|h2h5|4r3/p7/1p4kb/7R/3PN3/2P2K2/PP6/8 b - -|e8f8 f3e2 g6h5
1963||g5f4|2q3k1/p1p2pp1/2RQ3p/5P2/5B2/7P/Pr4r1/3R3K b - -|c8f5 d6d8 g8h7 d8d3 f5d3 d1d3 g2f2
1964|Mmas|b8d7|r1N2kr1/pp1n1pb1/6pp/2q5/5P2/7Q/PPP3PP/2KRR3 w - -|e1e8 f8e8 h3d7 e8f8 d7d8
1964|f7|b6b5|8/3q1pkp/p4Rp1/1pp5/2P5/1P2P3/P3K3/5R2 w - -|f6f7 d7f7 f1f7 g7f7 c4b5 a6b5 a2a4
1964|q|f8d8|2rr2k1/p4p1p/1p2p1pB/2np4/6R1/P2q2QP/5PP1/5RK1 w - -|g3e5 f7f6 e5f6 d8d7 g4f4 d3f5 f4f5
1964|x|b2e2|3r2k1/pp3pp1/2p1b1p1/4P3/5B2/8/P3Q1PP/3r1R1K b - -|e6g4 f1d1 d8d1 e2d1 g4d1
1964|z1|g3h4|8/8/8/5Kpp/7k/7P/6P1/8 w - -|g2g4 h5g4 h3g4 h4h3 f5g5
1965|D5|c4d2|8/8/2p5/3kp3/1P2n1P1/8/3NK3/8 b - -|e4d2 e2d2 d5e4 g4g5 e4f5 d2e3 f5g5 e3e4 g5f6
1965|P|b1d1|3R4/5pkp/2p1P1pb/2p5/2P5/8/P3RK1P/3r2r1 w - -|d8d1 g1d1 e6e7 h6g5 e7e8q
1966|Ma|f4d2|1rr3k1/2q4p/p2p2p1/3Pp3/6P1/pPb2N2/2PB3Q/1K1R1B1R b - -|a3a2 b1a2 c7a5 a2b1 a5a1
1966|Ms|h5h4|3r1k2/5p1r/3p4/2pQpN2/4P1np/3P1qP1/1R3P2/5BK1 w - -|d5d6 d8d6 b2b8 d6d8 b8d8
1966|M|h3h2|2k5/pp1n1pp1/6p1/1Pp3r1/2B1N2r/P7/2P2PPQ/R4RbK b - -|h4h2 h1g1 g5g2
1966|d3|e3e4|8/4r1pp/5pk1/1p1Rr3/4P3/2P4P/5KP1/4R3 b - -|e5d5 e4d5 e7e1 f2e1 g6f5 d5d6 f5e6
1966|vPr|d7a7|6kb/r7/4PP2/2K5/4B3/5P2/8/8 w - -|e6e7 g8f7 e4g6 f7f6 e7e8q
1967|3|h6h7|8/2R4r/6k1/5p2/4p3/4K1P1/5P2/8 w - -|c7h7 g6h7 e3f4 h7g6 g3g4 f5g4 f4g4 g6f6 g4f4
1967|D1|e6d6|8/8/3k4/4p1P1/4K2p/7P/8/8 w - -|e4f5 e5e4 f5e4 d6e6 e4f4
1967|ML|h1g1|5k2/p4pp1/4p3/6q1/2n1B3/2N2P1P/PPP1K3/1R4R1 b - -|g5d2 e2f1 c4e3
1967|M|h5h6|4Q2b/8/7K/B2p1k2/P2P2qP/8/8/8 b - -|g4g7 h6h5 g7h7
1967|cD7|e2c4|8/2k4p/3p2pP/5p2/2q5/8/1P1R1PP1/2K5 w - -|d2c2 c4c5 b2b4 c7d7 b4c5
1967|gvs|d6e5|r4r1k/1bqnb2p/p5p1/P1p1p3/8/1BB4P/1P2QPP1/3RR1K1 w - -|d1d7 c7d7 e2e5 e7f6 e5f6 f8f6 c3f6
1967|ms|c2c8|1rR4k/1B1b2pp/p2P1p2/4n3/q4N2/6P1/P4P1P/3Q2K1 b - -|b8c8 d1a4 c8c1 g1g2 d7a4
1968|1|f4f3|8/2p5/p4kp1/1pPP1p2/1P5P/P4Kp1/5P2/8 b - -|g3f2 f3f2 f6e5 d5d6 c7d6 c5c6 e5e6 c6c7 e6d7 c7c8r d7c8
1968|M2O|d7d2|6k1/6pp/pb2p1r1/1p2N3/4P2Q/1P6/P2R1rPP/5RK1 b - -|f2g2 g1h1 g2g1 f1g1 g6g1
1968|Mas|e3b6|2rq1k2/4p1RR/1Bnp2P1/3Nn1P1/1p2P3/1p6/rP1QB3/1K6 b - -|a2a1 b1a1 c8a8 e2a6 a8a6 a1b1 a6a1 b1a1 d8a8 b6a5 a8a5 a1b1 a5a2 b1c1 a2a1
1968|Mf|f1f2|3rkb1r/p1Qb1ppp/5n2/8/5B2/1BPP4/PP2qRKP/RN6 b k -|d7h3 g2h1 e2e1 f2f1 e1f1
1968|Ms|d2c3|r2r4/pp6/4BRp1/2k1n3/4PQ2/2K2N2/PPP3P1/5q2 b - -|d8d3 c2d3 f1d3
1968|M|f2e2|6k1/2R5/4q1p1/4Pp1p/8/2p1P1R1/Q3K1PP/3r4 b - -|e6a2 e2d1 a2d2
1968|P6|e5c3|8/8/8/K7/p7/PqQ5/kP6/8 b - -|b3c3 b2c3 a2a3 c3c4 a3b3 c4c5 a4a3 c5c6 a3a2 c6c7 a2a1q
1968|c|f5f4|3r1rk1/5q1p/pp1pb1p1/2p3QN/1PPn1p2/6P1/P5BP/3RR1K1 w - -|d1d4 c5d4 e1e6
1968|gadfrs|h3g5|r5k1/pb1npr1p/1p1p2pQ/q5N1/2PnP1P1/2N2P2/PP6/R3KB1R b KQ -|a5g5 h6g5 d4f3 e1f2 f3g5
1968|kcr|b6d8|3q4/7k/2R5/4p3/1P2P2r/8/2Q2bK1/8 w - -|c6c7 h7g6 c2c6 d8f6 c6e8 g6h6 c7c6
1968|q|g4g5|8/pbpR4/6k1/6Pp/1p3P2/4N2P/1P5K/2r5 b - -|h5h4 d7d1 c1d1
1968||h8e8|r1b1R3/ppp2kp1/2nb1q2/3p4/3P4/2PB1P2/PP3K2/RNBQ2N1 b - -|f6h4 f2f1 c8h3 g1h3 h4h3 f1e1 a8e8
1969|Mcs|f8f7|1r4k1/pb1Q1r1p/1p3Bp1/2p2n2/5P2/2R4P/1q2B1PK/3R4 w - -|d7d8 b8d8 d1d8 f7f8 e2c4 b7d5 c4d5
1969|d4|d3a6|8/1pK5/b1p5/2Pp1p2/3P1B2/4P3/3k4/8 w - -|e3e4 d2d3 e4f5 d3e4 f5f6
1969|d4|g5h5|8/3b4/3p4/p1pPp2k/1pP1K3/1P3P2/P7/3B4 w - -|f3f4 h5g6 f4e5 g6g5 e5d6
1969|dcq|c2b3|2r1k3/5pp1/2nR3p/2B1p3/4P3/1P6/1P3PPP/2K5 b - -|c6b4 c1d2 c8c5
1969|q4|e2c4|8/8/1p3p2/3Bp2p/2bkP2P/8/5KP1/8 w - -|d5c4 d4c4 g2g4 h5g4 h4h5 b6b5 h5h6 b5b4 h6h7
1969|r|e7e8|R3Q3/8/2p5/1p1k1pp1/8/4K1P1/2P1b3/5q2 b - -|f5f4 g3f4 g5f4 e3d2 f1d1 d2c3 d1d4 c3b3 e2c4
1969||e8e7|3r1k2/p3rp2/1p3p1p/3n4/5P2/2N2R2/PP4PP/4R1K1 w - -|e1d1 e7d7 f3d3 d5c3 d3d7 d8d7 d1d7
1970|3|b5b6|8/8/1P6/8/P5kp/3Rp3/6K1/4r3 b - -|h4h3 g2h2 e1e2
1970|7|c2c7|8/1pq2R2/pk4p1/3P4/PK6/3P3p/8/8 w - -|a4a5 b6a7 f7c7
1970|M3|e4f4|8/6R1/2p1kp2/R1P1P2P/5KP1/1P1rr3/P7/8 b - -|e3f3 f4e4 d3e3 e4d4 f6e5 d4c4 e3e4
1970|d|b1e1|6k1/1pp2pp1/p5rp/8/1PPPq3/P4p2/7Q/4R1RK b - -|g6g1 e1g1 f3f2
1970|gcf|g3e4|8/p1p2kp1/1p1p3p/3Pb3/4NB2/P1P4P/1PqQ1PPK/8 b - -|c2d2 e4d2 e5f4 h2g1 f4d2
1970|i|h7h5|3r1r1k/p1p1Q1p1/8/2p2p1p/2n3q1/P1P5/6PP/2B1RRK1 w - -|f1f4 g4g6 f4c4 f8e8 e7h4
1970|p|e5e6|5rk1/1p1bq1p1/2n1P1Qp/p1pp1pp1/P2P4/2P5/1P3PPP/RB2R1K1 b - -|d7e8 g6f5 f8f5
1971|M2|g4f3|r3kbnr/ppp2ppp/2n5/7q/P2pN3/5b2/1PPB1PPP/R3QRK1 w kq -|e4f6 e8d8 e1e8
1971|Ms|f1f3|2kr2r1/1pp2p1Q/p2b1p2/8/5P2/1P2nR1P/P1P4K/RN6 b - -|d6f4 f3f4 g8g2 h2h1 d8d1 f4f1 d1f1
1971|cr|b5d7|6k1/3B4/3pp2p/p1r4P/1p4P1/1P3P2/P1rN4/3KR3 b - -|c2c1 d1e2 c5e5 d2e4 c1e1 e2e1 d6d5 e1f1 d5e4 f3f4 e5c5
1971|ef|f6d7|r3k2r/1ppnqp2/pbp4p/6p1/4P3/1QN2PB1/PP3P1P/R2R2K1 w kq -|g3c7 b6c7 b3b7 e8g8 b7c7
1971|e|c6a7|4kb1r/N4ppp/4pn2/3pB3/3P4/4P3/P1r2PPP/RN2K2R b KQk -|c2c1 e1e2 c1h1
1971|h|d1d5|7r/pq2b1p1/1p3k1p/2pRnp2/4p2N/4P1QP/PP3PP1/5RK1 b - -|b7d5 f2f4 e4f3
1971|i|h5h4|8/3b4/4p3/1pPpk1p1/2pN3p/2P1K3/6PP/8 w - -|c5c6 d7c8 d4b5
1971|q1|g5f4|8/8/8/p2p4/2pk1K2/P7/1PP5/8 b - -|a5a4 c2c3 d4d3 f4e5 d3c2 e5d5 c2b2 d5c4 b2a3
1971||f4g3|8/R6p/6pk/6b1/1PPp2P1/2nP2QP/4qP2/6K1 b - -|e2e1 g1g2 c3e2 g3b8 e2f4 b8f4 g5f4
1972|7|h7h6|3Rr1k1/4P1p1/p6p/1p2p2q/8/P7/1P4PP/5R1K w - -|f1f8 g8h7 f8e8 h5f5 e8h8
1972|D|f2b2|5r1k/p1p1R1pp/8/3Q4/8/2P4P/Pq4P1/7K w - -|d5f7 b2c1 h1h2 f8g8 e7e8 c1f4 f7f4
1972|M5|b4a4|8/8/8/pNpK4/k1p5/1p6/1P6/8 w - -|d5c5 c4c3 b5c3
1972|MU|f7e8|3rkr2/p6R/1p6/2pq4/6Q1/1P6/P2Pp3/6K1 w - -|g4e2 d5e6 e2e6
1972|cfqr|h7h8|5r1k/8/1p3p1b/pQp2B2/1q2P3/6PK/PP6/8 w - -|b5d7 h6g7 d7d1 f8f7 d1h5 h8g8 f5e6 b4e4 h5f7 g8h7 f7h5
1972|dfr|f3f2|rn3k2/pp3p1R/8/3Q1p2/6q1/6n1/PPP2K2/RN3B2 b - -|g3e4 f2e1 g4g3 e1d1 g3f3 f1e2 e4f2 d1e1 f3d5
1972|d|e7g8|6Nk/p2p2p1/7p/3ppp2/P2B1q2/1QP3R1/1P3PPP/5bK1 b - -|f4c1 h2h3 f1c4 g1h2 c4b3 d4e5 h8g8
1972|mDs|f5e4|r3r2k/pp2bQpp/2p2n2/4N3/3Pq3/4B1P1/PP3PK1/R3R3 w - -|f2f3 e4d5 e5g6 h7g6 e1h1 f6h5 f7g6 h8g8 h1h5
1973|acs|e1e3|3rr1k1/2p2pp1/p4n1p/2P1N2q/1P1P4/4R2P/3Q1PPK/6R1 b - -|e8e5 e3e5 f6g4 h2h1 g4e5
1973|fr7|a3a4|8/8/p7/2p1kpp1/P2r4/1P1pK1P1/3Q4/8 b - -|d4e4 e3f3 g5g4 f3g2 e4e2 d2e2 d3e2
1973|i|d5c6|r4rk1/pb1N1pp1/1pBq3p/2p5/8/3P4/P1P2PPP/1R1QR1K1 b - -|d6c6 d1g4 f7f5 g4h3 c6d7
1973|p|f7f6|1nkr1br1/1pp4p/4pp2/1PPnNqp1/2QP4/8/1P3PPP/R1B2RK1 w - -|g2g4 f5e4 f2f3 e4b1 a1b1
1973|r|c2c3|r4rk1/1p4pp/3N4/pP1Pp3/P3N2q/2P2R1P/8/4nRKQ b - -|e1f3 f1f3 h4e1 g1g2 e1h1 g2h1 f8f3
1973|xr|e3e2|r2k1bQ1/pp4p1/4prBp/3p4/bP6/P7/4q1PP/4RR1K w - -|g8f8 f6f8 f1f8 d8c7 f8f7 c7d6 e1e2
1973|z1|c7b6|8/7p/1k4pP/1Pp1KpP1/2P5/8/8/8 w - -|e5d5 f5f4 d5e4
1973||a7a5|rr6/1N1k1ppp/4pn2/p2pq3/1Q6/8/P4PPP/2R2RK1 w - -|b4b5 d7e7 b5c5 e7e8 b7d6 e5d6 c5d6
1973||e3d4|7r/2pqkp2/Q2p3p/1p6/3B4/5P2/PP3P2/R4RK1 b - -|h8g8 g1h2 d7f5 a1e1 e7d7 a6b5 f5b5
1974|M6|c2c1q|4Q3/8/8/3k1K1p/2pP2pP/6P1/8/2q5 w - -|e8d7
1974|Mkcs|d4e5|r2kr3/2p1bQpp/p2pB3/1p2q1B1/8/8/PPP3PP/5R1K w - -|f7e7 e8e7 f1f8
1974|P1|h4h3|8/p7/1p1P4/4K3/5p2/PP4kp/6P1/8 w - -|g2h3 f4f3 d6d7 f3f2 d7d8q f2f1q d8g5 g3h3 g5f5 f1f5 e5f5
1974|eas|f8e7|8/pq2kp2/7Q/2br4/8/P5P1/7P/5R1K w - -|f1f7 e7f7 h6h7 f7e6 h7b7
1974|kvfs|c8d7|6k1/1b1q3p/p2p2pQ/1prP1pN1/4B3/1Pb4P/P4PP1/4R1K1 w - -|e4f5 g6f5 e1e8 d7e8 h6h7 g8f8 g5e6 e8e6 d5e6
1974|r3|e7f8|5k1r/7P/2p1p3/4K3/p2P4/R7/8/8 w - -|a3a4 h8h7 a4a8 f8g7 a8a7
1974|z1|a3a4|8/2p5/2p5/2P5/kP6/2K5/8/8 w - -|c3c4 a4a3 b4b5 c6b5 c4b5 a3b3 c5c6
1974|z1|f6e6|8/8/p1p1k2p/1p4p1/1P1P2P1/P2K3P/8/8 w - -|d3e4 e6d6 e4f5 d6d5 f5g6 d5d4 g6h6 c6c5 b4c5 d4d5 h6g5
1975|M2f|h5h6|r4rk1/ppqb3p/2pb2pQ/3p2B1/3Pn3/2NB3P/PPP3P1/R4RK1 b - -|d6h2 g1h1 e4g3 h1h2 g3f1 h2g1 c7h2
1975|Mafs|g3g4|2R1brk1/7p/p3p1pq/1p1pP3/3P2Qb/3B4/PP2N1PP/7K b - -|f8f1 e2g1 f1g1 h1g1 h6e3 g1h1 e3e1 d3f1 e1f1
1975|e6|d6d2|8/p5kp/6p1/8/P7/5qPK/3Q1P2/8 b - -|f3h1 h3g4 h1h5 g4f4 h5h6 f4e5 h6d2
1975|r|h2h3|rn1qk2r/1bp1bppp/1p2p3/p3P3/2PP2n1/2NB1N1P/PP4P1/R1BQK2R b KQkq -|e7h4 g2g3 h4g3 e1f1 g4f2
1975|v|b3b2|4Q3/4Bp2/4p1kp/1r2b1p1/8/6PP/1r3P1K/8 w - -|e8g8 e5g7 e7f8 b2f2 h2g1 f2d2 g8g7 g6f5 g7f7
1975|x|b1b2|4r1k1/1p3p1p/p3nBp1/2p5/P2bN3/5P2/1q1Q2PP/2R4K w - -|d2b2 d4b2 f6b2
1976|2fD|f7f6|r3r1k1/pp1bP2p/5pp1/2qN2B1/3b1PP1/1B4nP/PPP5/2KRR3 w - -|d5f6 g8g7 f6d7 d4e3 c1b1
1976|Mas|g1h1|2R5/3q2pk/5p1p/3p4/3bbP2/8/P5PP/2Q1R2K b - -|e4g2 h1g2 d7g4 g2f1 g4f3
1976|Mks|d1d3|3r2k1/2Q2pp1/2p4p/p1P5/P2q1P2/3RR1P1/1r5P/6K1 b - -|d4e3 d3e3 d8d1 e3e1 d1e1
1976|c|g4f4|1r4k1/pb3pp1/8/1R5B/N4Q2/4q1P1/P6P/5K2 b - -|e3f4 g3f4 b7a6 a4c3 a6b5
1976|f|d7c7|1R6/2q2pk1/4p1pp/3n4/2rP4/Q4N1P/5PP1/6K1 w - -|a3f8 g7f6 f8h8 f6f5 g2g4 f5e4 f3d2 e4d3 d2c4
1976|gc|g2f3|5r2/8/1R2P3/5BkP/6Pr/5K2/8/8 b - -|h4g4 e6e7 f8f5
1976|kfr|g7h6|r3nr2/5q1k/2p4b/3ppn2/p1P1N2P/P2B4/1P1Q1P2/2K3RR w - -|e4g5 h7h8 g5f7 f8f7 g1g5
1976|kf|e3f4|r6k/pp3Rpp/2pp4/4p3/4Pb1q/2N5/PPP1Q1PP/7K w - -|g2g3 f4g3 e2g2
1976|vc|g1g2|2kr4/Bp2b2p/2b1p3/3p1p2/3N4/7q/5PR1/2RQ1K2 b - -|d8g8 d1f3 h3h1 f1e2 h1g2 f3g2 g8g2
1977|fD|c3d3|3r1r1k/p5pp/1pp2q2/8/3P4/PB1QP3/1B3PPP/3R2K1 b - -|f6f2 g1h1 f2b2 b3c2 g7g6
1977|fP|f4e6|6k1/1p5p/p3NR2/8/8/1PB3p1/P4q2/1K6 b - -|g3g2 f6f2 g2g1q b1c2 g1f2
1978|M|h6g6|8/8/p5R1/1b1k1pp1/3B4/2P1K3/1r3PP1/8 b - -|f5f4 e3f3 b5e2
1978|gc|g1g2|7r/3nkpp1/pp2p1qr/2p1Pn2/1P1pQPB1/P2P3P/2P2BK1/R6R b - -|h6h3 h1h3 g6g4
1978|h|b7g2|r5k1/4b1p1/p3pnQn/1p2P2N/3q4/3B4/PP4bP/5R1K w - -|g6g2 f6h5 g2a8
1978|p|g2g3|r5k1/1Rbn2pb/2qp3p/p1p1p3/P1P4N/2BP2PP/1Q3P2/2N3K1 b - -|d7b6 b7c7 c6c7
1978|q1|e3d4|8/8/1p6/pKp3p1/P2k3p/1P5P/6P1/8 w - -|b5b6 d4e3 b6a5 e3f2 a5b5 f2g2 a4a5 g2h3 a5a6 g5g4 a6a7
1979|M2s|h8h7|r1q5/5rpk/5pNp/pb1p1Q2/2nP4/2P3P1/6PP/4RRK1 w - -|g6f8 h7g8 f5h7 g8f8 h7h8
1979|Mar3|c8b8|1k6/1P2r3/P1K5/8/5p2/8/4p3/4R3 w - -|a6a7 b8a7 e1a1 a7b8 a1a8
1979|Mc|c3d4|3r4/2p1kp2/1p4P1/p2P1R2/PnNKP3/1P5r/1P5P/3R4 b - -|b4c6
1979|Pq1|g7g5|8/8/2k4p/4p1p1/1pK1P3/1P4P1/P7/8 w - -|g3g4 c6d6 c4b4 h6h5 g4h5 g5g4 h5h6 g4g3 h6h7 g3g2 h7h8q
1979|h|e4e3|1r4k1/1b1r1ppp/4p3/p5P1/2PN1Pq1/1P1PR3/P4QP1/5RK1 b - -|d7d4 e3g3 g4h4 f2d4 h4g3
1979|vf|g4e3|8/1p6/2bp1Q2/1k1p4/p4P2/P3N1Pp/1PP1qB2/6K1 b - -|h3h2 g1h2 e2f2 h2h3 f2e3
1980|6|c5e7|8/3Qqkp1/7p/1P6/8/4p2P/6PK/8 w - -|d7e7 f7e7 h2g3 e3e2 g3f2 e2e1q f2e1
1980|MvsB|a2a3|2rq1rk1/p3bppp/1p2p3/3p3P/1n1P1Bn1/P1Pb1N2/1P1N1PP1/1BKRQ2R b - -|b4a2 b1a2 c8c3 b2c3 e7a3
1980|Pq1|d4c3|8/8/8/1p3pp1/8/2kP2PP/4K3/8 w - -|h3h4 g5h4 g3h4 b5b4 h4h5 b4b3 h5h6 b3b2 h6h7 b2b1q h7h8q c3c2 h8c8
1980|f|c2c3|2rqk3/3p1p1p/p3p1r1/1p3n2/5B2/2P2Q2/PP3PPP/3RR1K1 b - -|f5h4 f3d3 h4g2 f4g3 g2e1
1980|p|b8b3|6k1/p2r1p2/2p1pbp1/5q1p/2PP1P2/PrB2QPP/3R2K1/3R4 w - -|g3g4 h5g4 h3g4 b3c3 g4f5
1980|v|e6e3|4r1k1/2R3p1/8/8/5P2/4r1q1/6Pp/Q3R2K w - -|e1e3 e8e3 c7c8 g8h7 a1b1 g3g6 c8h8 h7h8 b1g6
1981|2i|d5d6|7r/1pR5/p2Q1qk1/4p3/4P1p1/1P3nP1/1P4K1/3RN3 b - -|h8h2 g2f1 f3d2 f1g1 f6d6
1981|6|h6h7|8/1k5P/1p6/pQ6/P2q4/2p3PK/8/8 b - -|c3c2 b5f1 d4d7 h3g2 d7h7
1981|D5|e5d4|8/pp6/4p3/1PP4n/3k4/6p1/P7/5K2 w - -|c5c6 g3g2 f1g1 b7c6 b5c6
1981|M2acs|f5g6|3r2k1/pp3pp1/2n2qb1/4n2Q/2B4N/1P6/P1P2PP1/1K5R w - -|h5h8 g8h8 h4g6 h8g8 h1h8
1981|MafsA|a1b2|2r2rk1/p4ppp/b2p4/4pN2/3pP2Q/1P2R3/1qPK1PPP/8 w - -|f5e7 g8h8 h4h7 h8h7 e3h3
1981|MvfsC|f6d5|5rk1/2R1Qppp/p7/1b1n1B2/8/6qP/PP3NP1/6K1 w - -|e7f7 f8f7 c7c8 b5e8 c8e8 f7f8 f5e6 g8h8 e8f8
1981|M|e7f7|8/pb3kr1/3p4/8/2qP4/5P1Q/P5PP/4R2K w - -|h3f5 f7g8 e1e8
1981|cr|a8e8|4rk2/pbp3q1/1p1pQ3/8/8/1PP4R/P1P2P2/2K5 w - -|e6f5 g7f7 h3h8 f8e7 h8h7 f7h7 f5h7
1981|qs|a5a6|1r4k1/4Qp1p/P3b1p1/8/2pq4/5BP1/3r1PKP/4RR2 b - -|b8b2 e1e6 d2f2 f1f2 d4f2 g2h3 f2h2 h3g4 h2h5 g4f4 h5f5
1981|q|e3a3|2q2r1k/1Rp3pp/3p4/4n2r/2P1P3/Q4P1P/B5PK/1R6 b - -|e5f3 a3f3 f8f3 b7b8 f3f8 b8c8 f8c8
1981||d4d3|2kr1b1r/1p3ppp/4p3/1Pp1P3/1n3P2/1Q1qB3/1P4PP/R4RK1 w - -|a1a8 c8c7 b5b6 c7c6 b3a4 d3b5 a4b5 c6b5 a8d8
1982|D|e8f8|5R2/p1p2kpp/8/2N2p2/2Pr4/P4P2/6PP/7K b - -|f7e7 h2h3 d4d1 h1h2 e7f8
1982|c|a5d8|r1bq1rk1/p4p2/4p1p1/3p3p/5P1P/3B2R1/P1P3P1/R2Q3K w - -|d1h5 d8f6 d3g6 f7g6 g3g6
1982|df|e3d4|2r3k1/5ppp/4p3/p3N3/3Bn3/PQb2P2/6PP/2R3K1 b - -|c3d4 g1f1 c8c1 f1e2 e4c3 e2d2 c1d1 b3d1 c3d1
1982|d|f1g1|6r1/3k1p1p/p1pbp2q/2pp1b2/8/1P1PPN1P/P1PN1PP1/R2Q2RK b - -|f5h3 g2g3 h3g4 f3h2 g4d1
1982|i3|c3d3|8/1p3k2/4R3/1P3p2/2r4r/3K4/4R2P/8 b - -|h4d4 d3e3 f7e6
1982|p|e1c1|r1b2kn1/pp6/2p2np1/3pq1p1/5p2/3BPQ2/PPPN1PPP/2KR3R b - -|c8g4 e3f4 g5f4 d3g6 g4f3
1982|qD|g1g2|6k1/5r2/3b1q2/1Qp1p1p1/3p4/PP1P2P1/1P1B1PK1/5R2 b - -|f6f3 g2g1 f7h7 b5e8 d6f8 e8g6 g8h8
1982|z1|b4b3|8/8/8/5K2/3p4/1k1P4/8/8 w - -|f5e5 b3c3 e5e4 c3c2 e4d4
1982|z3|e2d3|8/2k5/3p4/3Pp1p1/r3P1P1/3KR3/8/8 b - -|a4a3 d3e2 a3e3 e2e3 c7b6 e3d3 b6b5 d3c3 b5c5
1983|3|e5e3|8/R6p/4p1p1/p4pk1/6P1/2P1rPKP/8/8 w - -|h3h4 g5f6 g3f4
1983|6|g6h5|6Q1/5p1p/5P2/1p1pP2k/2pP4/pqP5/6KP/8 w - -|g8f7 h5h4 f7h7
1983|Dr|h3h2|8/2p5/2p1n1k1/P7/5p2/3P1K2/2P3pp/6R1 w - -|g1g2 e6g5 g2g5 g6g5 f3g2 f4f3 g2h2 g5f4 h2g1 f4e3 g1f1
1983|MPqs|e4c3|8/p5pp/2p1k3/1P6/3b4/2Np3P/1P1Pr1PK/R1B5 b - -|d4e5 h2g1 e5g3 c3e2 d3e2 b2b3 e2e1q
1983|Mr|h2g1|8/p1p2qk1/2p1P3/3p4/P7/2PQ2Pp/2P1Rr2/6K1 b - -|h3h2 g1h1 f2f1 h1h2 f7h5 h2g2 h5h1
1983|Mx|c7d7|r7/1p1q3p/p1kbQ1p1/3p1p2/PPbB4/6P1/2R4P/6K1 w - -|c2c4 d5c4 e6c4 d6c5 c4c5
1983|P3|b2b4|r7/8/8/5pp1/1P6/2KR2P1/6k1/8 b - -|a8a3 c3c4 a3d3 c4d3 f5f4 g3f4 g5f4 b4b5 f4f3 b5b6 f3f2 d3d4 f2f1q
1983|kfs|a1b1|4rrk1/p3R1bp/1qp2np1/2pp4/8/N1PP3P/PP2QPP1/1RB3K1 b - -|e8e7 e2e7 f8e8 e7d6 e8e1 g1h2 f6g4 h3g4 g7e5 d6e5 e1e5
1983|s4|g3g4|5k2/8/8/p1p2P2/1pP2KPP/1P6/P4p2/3b1B2 b - -|d1b3 a2b3 a5a4 b3a4 b4b3 f1d3 b3b2
1983||g4f3|8/p5p1/8/1P6/3K4/5k2/P7/8 w - -|a2a4 g7g5 a4a5 g5g4 b5b6 a7b6 a5a6 g4g3 a6a7 f3f2 a7a8q
1984|M2asU|f8f3|2kr4/1bpn4/1p2p3/8/1PQ5/q1B2rP1/6KP/2R2R2 w - -|c4c7 c8c7 c3e5
1984|Mcs|e4f5|3r1RQ1/p2r4/6p1/2pp1bk1/6P1/P5KP/8/7q w - -|f8f5 g5h6 f5h5 g6h5 g4g5
1984|M|e6d7|r1bq3r/pppk2p1/1bnp1nQ1/6p1/3P4/2N2N2/PP3PPP/R3R1K1 w - -|g6f5
1984|d|f6d5|4r1k1/2pq1pp1/2bp3p/1ppn2rP/4P1P1/2N2PQ1/PPP2K2/3RR3 w - -|e4d5 c6b7 e1e8 d7e8 f3f4
1984|m|g7f6|2r2k2/p3qp2/1p2pp2/3b2Q1/3P2N1/7B/PP5P/6K1 w - -|g5h6 f8e8 g4f6 e7f6 h6f6
1985|1|d5e6|8/8/4k1p1/p5Pp/1p3P1P/3K4/P7/8 w - -|d3c4 e6f5 c4b5 b4b3 a2b3
1985|MfsW|g7f6|5b2/2Q2p2/4pkp1/1p1qN2p/7P/6P1/5P1K/8 w - -|c7f7 f6e5 f7f4
1985|Mms|a8a1|6k1/1b3R1p/6pP/1p1pN3/1PpPn3/2P1P3/6RK/r3r3 w - -|g2g6 h7g6 h6h7 g8h8 e5g6
1985|Ms|g8h8|r1b4k/1pq4p/p4ppB/2p1b3/2B5/2P2Q2/PP3PP1/4R2K w - -|f3f6 e5f6 e1e8
1985|Mvc|e7e6|r6q/6R1/pp1pkp1B/4p2Q/4bn2/8/PPP4K/8 w - -|h5f7 e6f5 g7g5
1985|kPDs|c3d4|4r2k/5Qp1/4P2p/p2p4/2pq4/7P/P5P1/5RK1 w - -|g1h1 e8b8 e6e7 d4e5 f7f8 h8h7 f8b8 e5b8 f1f8 b8e5 e7e8q e5e8 f8e8
1986|6|c6b6|8/8/kq4p1/5p1p/1Q5P/6P1/5P1K/8 w - -|b4b6 a6b6 h2g2 b6c5 g2f3 c5d5 f3f4 d5e6 f4g5 e6f7 g5h6
1986|MsL|b6b7|5k2/1R4r1/p1p1bN1p/2Pp1p2/3P1P2/PR4nP/1Q4BK/4q3 b - -|e1h1 g2h1 g3f1
1986|cq|d8d6|r4rk1/6p1/p1nqppR1/1p6/3P3B/2Q1PP2/4KP1P/R7 w - -|a1g1 a8a7 h4f6 f8f6 g6f6
1986|kDr|f6e6|r4r2/pp5k/2n1Q1pq/4p3/4P3/2P5/P2N2PP/1R1K3R b - -|a8d8 b1b7 h7h8 b7d7 d8d7 e6d7 f8d8 d7h3 d8d2 d1c1 h6h3
1986|keqs|d8d6|1k2r3/Rbp3pp/1p1rPp2/1q1p4/3P4/Q2P1N2/5PPP/4R1K1 w - -|e1a1 b5c6 a7a8 b7a8 a3a7 b8c8 a7a8 c6a8 a1a8 c8b7 a8e8
1986|m|e7e2|1q3rk1/pp1N1pp1/2p2np1/3p4/3P4/2P4P/PPQNrPP1/4R1K1 w - -|d7f6 g7f6 e1e2
1986|qD3|h3h2|6k1/5p2/8/8/1PP2K2/r7/6pp/6R1 w - -|g1g2 g8f8 g2h2 a3c3 h2h8 f8e7 h8c8 e7d7 c8c5
1986|vcs|c8c2|5rk1/3R1pp1/p6p/1p1Q4/8/1P5P/q1r2PP1/4R1K1 w - -|d7f7 f8f7 e1e8 g8h7 d5f7 a2a1 g1h2 a1f6 f7g8 h7g6 e8e6
1986|zq1|h5h4|8/1p6/p1p1k3/P3Pp2/1P1K3p/2P4P/8/8 w - -|c3c4 f5f4 d4e4 f4f3 e4f3 e6e5 f3g4 c6c5 b4c5 e5d4 g4h4
1987|1|b6b5|8/8/p1K5/1pp2k2/P1P5/8/8/8 w - -|a4b5 a6b5 c6b5
1987|Ps|d6e8|4N3/2r3bk/R1P3pp/3R4/P1P1pr2/7P/6P1/6K1 b - -|e4e3 e8g7 e3e2 d5e5 f4f1 g1h2 e2e1q e5e1 f1e1
1987|d|g5c5|r5k1/1b3p1p/p4Pp1/1pQ5/2p1r3/P1N5/1PP1B2P/R6K b - -|e4e5 c3d5 e5d5 c5d5 b7d5
1987|evr|h1h3|3r4/ppR3pp/6k1/8/6P1/P6q/2KNR3/8 w - -|e2e6 g6g5 c7g7 g5f4 e6e4 f4g3 e4e3 g3g2 e3h3
1988|PD5|a2c3|8/p7/8/5P1p/8/2n1K2P/2k3P1/8 w - -|e3d4 c3e2 d4e5 a7a5 f5f6 a5a4 f6f7 a4a3 f7f8q
1988|iD|c4e6|r1bq1rk1/ppp1n1b1/4Bn1p/4BQpP/3P4/2N5/PPP1N1P1/2KR3R b - -|g8h8 f5h3 g5g4 h3h2 c8e6
1988|q1|d5e6|8/2k3p1/1p2Kpp1/p1p5/P1P1PP2/6P1/7P/8 b - -|b6b5 c4b5 c5c4 e6f7 c4c3 e4e5 f6e5 f4e5 c3c2
1988|q6|c1a3|8/1ppQ3p/p5pk/3p4/1P5P/q5P1/5PK1/8 w - -|g3g4 a3b4 g4g5 h6h5 d7h7
1989|krs|e3h6|r2qk2r/1bpn1pbp/pp1p1npB/8/P1PNP3/2N2P2/1P1Q2PP/R3KB1R b KQkq -|f6e4 f3e4 d8h4 g2g3 h4h6 d2h6 g7h6
1989|q|f1e1|7R/2R2pp1/2p3k1/1p1b4/3r4/6P1/5P1P/4K3 b - -|d5f3 c7c6 f3c6
1990|MasW|f8e7|1Q6/3rkp1p/6p1/p3B3/P2P4/2q4P/5PPK/8 w - -|e5f6 e7f6 b8e5
1990|P1|b4a5|8/6p1/1p5k/P4p1P/P2p1P1K/2P5/8/8 b - -|d4d3 a5b6 d3d2 b6b7 d2d1q
1990|q|e4c5|8/1pkr4/p1n1Q3/2N5/3P4/4P3/Pr5b/R4K2 b - -|d7g7 e6d7 g7d7
1990|xs|a8e4|5rk1/6p1/3p3p/2b1pp2/1pP1bq2/3Q1BP1/1B3P1P/5RK1 w - -|d3d5 e4d5 f3d5 g8h7 g3f4
1991|2acs|b1d2|7k/pb4r1/1q1PQ2p/3n4/2p5/2P5/P2N1RPP/R5K1 b - -|g7g2 g1g2 d5f4 g2f1 f4e6
1991|P3|a5a4|8/6PR/1k6/7P/p4K2/7r/8/6r1 w - -|h7h6 b6a7 h6g6 g1f1 f4g4 h3b3 g7g8q
1991|P5|g5g4|8/5k2/4pP1P/p2p4/KpnP2p1/5N2/5P2/8 w - -|h6h7 f7f6 h7h8q
1991|p|d4g7|rnbqk1nr/pp3pQp/2pb4/8/8/8/PPP2PPP/RNB1KBNR b KQkq -|d8e7 f1e2 d6e5 g7g5 e7g5 c1g5 e5b2 b1d2 b2a1
1991|vc|g8f7|1r6/3bbkpQ/4p3/3pP3/p1pP4/P6R/1q3PPP/2r1R1K1 w - -|h3f3 e7f6 f3f6 f7e7 h7g7 e7d8 g7f8 d8c7 f8d6 c7b7 d6d7
1992|Mf|h4f3|r1b2rk1/pppp2pp/8/3n4/3Pn3/1P2PN1B/PBP3KP/RN1Q2R1 b - -|d5e3 g2h1 e4f2
1992|fDr7|e5f6|6r1/7p/p4P2/2k5/8/2P5/P5r1/5Q1K b - -|g2g1 f1g1 g8g1 h1g1 c5d6
1992|f|d6c7|6k1/2q4p/1p4p1/6N1/r1N3K1/3nQ3/6PP/8 w - -|e3e8 g8g7 g5e6 g7f6 e6c7 a4c4 g4g3 c4c7 e8d8
1992|mc|g6f8|r4Nk1/p5b1/2p5/1p1p1Q2/3Pn3/3BP1B1/q4PP1/1R3K2 b - -|e4g3 f2g3 a8f8
1993|5|a5b3|8/pp4k1/4p1p1/1PPp2N1/P2P4/1n6/8/7K w - -|c5c6 b7c6 b5c6 g7f6 c6c7
1993|5|f4f3|8/8/3n4/6KP/8/4kp2/6P1/8 w - -|g2f3 e3f3 g5g6 f3e4 h5h6
1993|m|b7e4|3r2k1/p2q1p1n/1p2p2Q/7P/3rB3/6P1/PP3P2/3RR1K1 b - -|d4e4 d1d7 e4e1 g1g2 d8d7
1993|m|d1a4|r1b1r1k1/p4p1p/2R2b2/1p6/QP1P1N2/6P1/5PBP/6KR b - -|e8e1 g2f1 b5a4
1993|p|e7d6|r4rk1/pp3ppp/2bb1n2/2p5/2Pq1B2/2NB4/PPQ3PP/R4R1K w - -|c3e2 d4d3 c2d3
1993|vf|c7g7|2r4r/6qk/p1bp1Qp1/1p6/5R2/8/PPP5/K7 w - -|f4h4 h7g8 f6e6 g7f7 h4h8
1993||g4d4|b1k3r1/p1p2p2/NpP1p3/1P1pP1q1/P2r4/5Q2/R5P1/5RK1 w - -|f3f7 g5e3 a2f2 g8g2 g1g2 e3g5 g2h1 d4h4 f2h2 h4h2 h1h2 g5h4 h2g2
1994|MasL|g8g7|3rr3/pp1b1pkp/6pN/4q3/6Q1/2P3R1/PP4PP/5RK1 w - -|f1f7 g7h8 f7h7 h8h7 g4g6 h7h8 h6f7
1994|f7|d4d3|5k2/2p1qp2/5R2/6P1/5R2/3p4/P5K1/8 w - -|f6f7 e7f7 f4f7
1994|gfs|b6a6|7r/1k6/r1p1q2p/p1RpP1p1/Pp1Q4/8/5PPP/1R4K1 w - -|c5a5 a6a5 d4b4 a5b5 a4b5
1994|xq|d2d5|3r3k/6p1/4Q2p/2bR4/q4r2/2P2N1P/6P1/3R3K b - -|a4d1 d5d1 d8d1 h1h2 c5d6 g2g3 f4f3
1994|zqD1|g7g6|8/4kp2/6p1/3K2P1/4P3/8/8/8 w - -|d5e5 f7f6 g5f6 e7f7 e5d6 g6g5 e4e5 g5g4 e5e6 f7f6 e6e7 f6f7 d6d7
1995|Mvcfs|d1d4|5rk1/pp5p/4p1p1/4b3/2QRN2q/6PB/PP2nP1K/1R6 b - -|f8f2 e4f2 h4g3 h2h1 g3h2
1995|eqs|d7f8|rr3nk1/2q2pp1/4p3/p2bP1pQ/P1pP4/2P1R3/1PB3P1/1R4K1 w - -|e3h3 f7f5 e5f6 g7f6 h5h8 g8f7 h3h7 f8h7 h8h7 f7f8 h7c7
1995|fq|c2d1|6k1/5p1p/5bp1/7q/P3P3/4PnPb/4BP1P/2RQ3K b - -|h3g4 e2f3 g4f3 d1f3 h5f3
1996|1|c6c5|8/p7/1p6/2pp1k2/3P2p1/2P1K1P1/PP6/8 w - -|d4c5 b6c5 b2b4 c5b4 c3b4
1996|M2arsO|h7g6|6k1/1ppr1r2/p3p1p1/n3Pp1Q/3p1P1B/1Pq1P2R/P5PP/6K1 w - -|h5h8 g8h8 h4f6 h8g8 h3h8
1996|Pq1|c7c5|8/8/1p6/p1p1k2p/4P2P/1P3K2/P7/8 w - -|a2a4 e5d4 f3f4 d4c3 e4e5 c3b3 e5e6 c5c4 e6e7 c4c3 e7e8q
1996|es|e3f4|3r4/1p2k1p1/2b1p1B1/p3P2P/2p2K2/6r1/PPP4R/5R2 b - -|g3g6 h5g6 d8f8 f4e3 f8f1
1996|f|f8f6|r5k1/ppp3pp/2nb1r2/4p3/Q3P1P1/2P2N2/PP1NK1P1/R4B1q w - -|a4b3 g8h8 b3b7 a8b8 b7c6
1997|5|a6a7|6k1/P1n5/8/6p1/3K4/1P3N1p/8/8 b - -|g5g4 d4e3 g4g3 f3h4 h3h2
1997|D|g7g6|8/3P1n2/4p1k1/4PprN/1pP3p1/pP4P1/P5K1/8 w - -|h5f4 g6h7 f4e6 g5g8 c4c5
1997|Ms|h5h4|6R1/6Q1/2q4p/5p2/4p1Pk/7P/4r3/2r3RK w - -|g7g5 h6g5 g8h8 c6h6 h8h6
1997|ed|f2f4|r2k1b1r/pp2p1p1/2p3Bp/3P4/2P2qn1/3Q4/PP4PP/R3R2K w - -|d5c6 f4d6 d3d6 e7d6 e1e8 d8c7 e8a8
1997|qr|f2f3|6k1/8/4N1KP/6P1/8/5r2/8/8 w - -|h6h7 g8h8 e6d8 f3f2 d8f7 f2f7 g6f7
1997|v|e1e2|3r2k1/p4ppp/8/2p1Pp2/2P2P2/qP6/P2rRQPP/R6K b - -|a3b2 a1e1 d2e2 e1e2 d8d1 e2e1 b2f2
1997||d8d7|r3r1k1/1p1qbpp1/p2p1n1p/2pP4/2P3b1/2NBRNP1/PP2Q1PP/4R1K1 w - -|e3e7 g4f3 g2f3 e8e7 e2e7 a8e8 e7d7 e8e1 g1f2 f6d7 f2e1
1998|M|h5e5|r4rk1/pp2bpp1/7p/3PQ3/P1NnP1bP/4B3/5PPn/R3KB1R b KQ -|e7b4 c4d2 d4c2
1998||c1b2|1k1r3r/p1pp1Q1p/Bp6/8/8/8/Pq4PP/5R1K w - -|f7d5 c7c6 d5d6 b8a8 d6c7 d8b8 c7d7 b2c2 f1f7
1999|4|d2f4|8/8/2k3p1/4p1Pp/2KpPb1P/2p3B1/2P5/8 w - -|g3f4 e5f4 c4d4 c6d6 d4c3
1999|7|e7f6|8/pp6/4Pk1p/5P2/qP1R1KP1/4P2P/8/8 w - -|d4d7 a4d7 e6d7
1999|Dr1|e5d6|8/6p1/3k4/K6p/2P4P/8/8/8 w - -|a5b6 g7g5 c4c5 d6e7 c5c6 g5g4 c6c7 e7d7 b6b7
1999|d4|d6e7|2B5/4k3/6p1/5P1p/P4Kb1/8/8/8 w - -|f5f6 e7f6 c8g4
1999|gd|h5e2|2r2rk1/pp3ppp/2q1pn2/2b5/3N4/2P1B2P/PP2bPP1/R2Q1RK1 w - -|d4c6 e2d1 e3c5 c8c6 c5f8 d1e2 f1e1
1999|g|b7d5|r2q1rk1/5ppp/p4n2/1pbb4/5P2/1B3N2/PB4PP/R2Q1R1K w - -|b2f6 d5b3 d1d8 f8d8 f6d8
1999|m|f6e4|r3r1k1/pp3pp1/2bR3p/8/4nB2/5BP1/PP3P1P/4R1K1 w - -|d6c6 b7c6 e1e4 e8e4 f3e4
1999|qD1|a2a4|8/8/8/1Kpk4/Pp6/8/1P6/8 b - a3|b4a3 b2a3 c5c4 b5b4 d5d4 a3a4 c4c3 b4b3 d4d3 a4a5 c3c2 b3b2 d3d2
1999|r|g2g4|8/2q2pk1/5Np1/1p5p/6P1/4PQ1P/1P6/6K1 b - -|c7c1 f3f1 c1f1 g1f1 g7f6
2000|M2|d4c3|r2r2k1/1b4pp/p3Rq2/1p3n2/6Q1/1Bp5/PP3P1P/6K1 w - -|e6e8
2000|MdW|h8f8|3r1r2/ppqkp3/4R3/5Qp1/2pP4/2P4P/PP1b1P2/1R4K1 w - -|e6f6 e7e6 f5e6
2000|M|d8e7|5b1r/p1p1kBpp/8/4N3/1r6/4B3/PP3PbP/2KR4 w - -|e3g5
2001|D4|d5c4|3b4/4k2p/b5p1/2p2p2/p1Bp1P2/P2P2P1/1P3B1P/6K1 b - -|a6c4 d3c4 d8a5
2001|M|f7e6|r2q1r1R/7Q/p2bkp2/2pp1p2/3P2P1/2P5/PP2N3/6K1 w - -|g4f5
2001|M|g2g1q|2k3r1/1rp2R2/8/1p6/3BQ2P/6q1/PPPK4/6q1 w - -|e4f5 c8b8 f7f8 g8f8 f5f8
2001|Ps|d5e6|8/8/3nBp2/k1p1pPp1/2P1P2p/1K3P1P/8/8 b - -|d6e4 f3e4 g5g4 h3g4 h4h3 g4g5 h3h2 g5f6 h2h1q
2001|q|a8d8|3rr1k1/1p3pbp/2p1p1p1/p2p4/PqPP1N2/1P2P1P1/2Q2P1P/2RR2K1 w - -|c4c5 e6e5 f4d3
2001|q|d4c4|6b1/8/7P/8/p1k2Np1/P1p2pP1/5P2/2K5 w - -|f4h5 g8h7 h5f6
2002|M|b5a6|8/3Q4/kp6/2p1P3/4B3/P3n3/5r1r/2K5 w - -|d7a4
2002|pk|d7e8|4q3/5pkp/p1Rp1pp1/1p1Br3/4P3/7P/PP3PP1/2R3K1 w - -|c6c8 e8e7 c1c7 e5e4 c7e7
2002|v|e8d8|r1br4/1pk2p2/4n3/3RPB2/6P1/pP3P2/P2K4/7R w - -|h1c1 c7b6 d5d8
2003|2|b5d6|r5k1/5p2/3N2p1/2pPr2p/2P1p1nq/4P2N/1RQ2PK1/5R2 b - -|e5g5 d6e4 g4e3
2003|7|h2h3|2k5/8/p5p1/1pp1p2p/4Pq1P/1P3P1K/P5P1/R6R b - -|g6g5 g2g3 g5g4 f3g4 h5g4
2003|Mr|g4g3|7r/pp3pp1/5n1p/5b1P/8/1q3Pk1/3Q2P1/6KR w - -|d2d6
2003|g|f7e7|6k1/3qr1p1/3p3p/1ppP4/1P2Q3/b5PP/R2B1P2/6K1 w - -|e4g6 c5b4 d2b4 d7b7 a2a3
2003||e4d2|8/4R1p1/7p/1Pp1Pk2/2P2r2/5P1P/3n2PK/8 w - -|e7f7 f5e5 f7f4 e5f4 b5b6 f4e5 b6b7
2004|3|e6f6|8/6R1/5k2/6pp/4p1rP/4K1P1/5P2/8 w - -|g7g5 g4g5 h4g5 f6g5 e3e4 g5g4 e4e3 h5h4 g3h4
2004|Mas|c6e5|r1bqr1k1/pp2bpp1/4p3/3nn1P1/3P4/P1N5/1P3PP1/1BRQK2R w K -|h1h8 g8h8 d1h5 h8g8 h5h7 g8f8 h7h8
2004|M|c7g3|r1b2rk1/1p4pp/p5P1/b7/3p3P/P1NB2q1/1PP3P1/R4RK1 w - -|g6h7 g8h8 f1f8
2004|M|e2f3|Q4R2/p5pk/6p1/1p4Bp/2pP2nP/P4K2/2q3P1/8 b - -|c2d3 g5e3 d3e3
2004|M|f6f5|3Q4/p5b1/p5p1/5kNn/3P4/1P2PP2/P6P/4qbK1 w - -|d8d5 g7e5 d5e5
2004|f|f3d3|6k1/1b2qp1p/p5pB/1p6/4r3/2PQ3P/PP3KP1/3R4 b - -|e7h4 f2g1 h4h6
2004|zD1|d4e4|8/5p2/4p1p1/1k2P2p/4KP1P/6P1/8/8 b - -|b5c4 e4e3 c4c3 e3f3 c3d3 f3f2 d3d2
2005|4|d5c5|8/8/6p1/1pk5/p2p1BP1/P1pKp3/8/8 w - -|f4e5 b5b4 e5d4
2005|M|f6e4|2r1kb1r/pp5p/8/4p1B1/2q1n3/PNP4Q/2K2P1P/3R3R w k -|h3d7
2005|M|h5h6|6Q1/8/7P/1p6/8/p1n2P2/2r5/K2k4 b - -|c2c1
2005|c7|e1b1|3r4/pP5k/P2r2pp/8/2Q2p2/4p3/6PP/1R4K1 b - -|d6d1 c4f1 e3e2
2005|m|c6f6|1r4rk/p1Q1R1pp/5R2/8/1q6/7P/P4PP1/6K1 b - -|b4b1 g1h2 g7f6
2005|pf|g5h4|5r1k/pp3qp1/2p5/3n1r1p/3PRB1Q/2P3PP/PP3P1K/4R3 b - -|g7g5 h4g5 f5g5
2005|q1|g3f2|8/pp6/8/8/1PP5/P7/5k1p/7K w - -|c4c5 f2e3 b4b5 e3e4 c5c6 b7c6 b5c6
2006|Mr|e8f7|7Q/p4k2/1p1K1P2/8/4q1P1/1b5P/8/8 w - -|h8g7 f7e8 f6f7 b3f7 g7h8 f7g8 h8g8
2006|Mvds|f7h8|1k3r1N/ppp5/4p2p/3q2p1/Q2P1n2/2P5/PP3RPP/5RK1 b - -|d5g2 f2g2 f4h3 g1h1 f8f1 g2g1 f1g1
2006|df|e5f7|r3r1k1/p1p2Npp/8/2q5/8/1P2n1P1/PB3R1P/RQ4K1 b - -|e3g4 b1f5 c5f2 f5f2 g4f2
2006|eD|h4g5|2r3k1/1p1b1pp1/p3p3/3pP1P1/3P4/1Pq1P3/P3Q1K1/1B3R2 b - -|d7b5 b1h7 g8f8 e2f2 b5f1
2006|f|d2d6|5r2/6kp/3R2p1/2n5/1p2P1QP/1P3P2/P5PK/q7 b - -|a1e5 g4g3 f8f4
2006|i|f6e4|r1bqr3/ppp2kpp/2np4/6B1/4n3/N1Q2N2/P4PPP/R2R2K1 w - -|c3c4 c8e6 c4e4
2006|xc|c6b4|r2qk2r/1b1p1ppp/1p2pn2/1Nb5/1nP5/6P1/3BPPBP/R2QK1NR w KQkq -|a1a8 b7a8 g2a8
2007|D6|c5f2|8/5pk1/3P1p1p/p7/5P2/6P1/4qQKP/8 b - -|e2f2 g2f2 g7f8
2007|Mvf|c3e4|r3k2r/ppp2ppp/2n1p3/2b5/2B1N1n1/P2P1NPq/1PP2P2/R1BQR1K1 b kq -|c5f2 e4f2 h3g3 g1f1 g3f2
2007|f|e3f4|2kr2r1/pbp2p1p/1pn1p3/3q1p2/3P1B2/2PB1P2/PP4PP/R2QR1K1 b - -|c6d4 c3d4 d5d4 f4e3 d4d3 d1d3 d8d3
2007|xc|e4e3|4r2k/1pp2Qp1/3p3q/p2P4/P7/2P1rR2/6PP/4R1K1 w - -|f7e8 e3e8 e1e8 h8h7 f3h3
2007|zqD1|h6h5|8/8/pp2k3/3pP1pp/PP1K4/6P1/7P/8 w - -|h2h3 b6b5 a4a5 g5g4 h3h4
2008|Mxs|g2f3|6k1/1p3p2/pq1R3p/6p1/P7/2Q2KPP/4r3/3R4 b - -|b6f2 f3g4 e2e4 g4h5 e4h4 g3h4 f2h4
2008|acfrs|e8d8|r2k1q2/pp1b4/2n1pnQ1/3p2N1/8/2P3P1/PP1N1PP1/2K4R w - -|h1h8 f8h8 g5f7 d8c7 f7h8
2008|g|g5e5|6k1/1q3p1p/1Pp1n1p1/3pQ3/2rB4/5P1P/1P4P1/3R2K1 b - -|c4d4 d1d4 b7b6
2008|m|f8f4|6k1/ppp1n1pp/8/3p4/3P1rb1/3Q2Pq/PP3P1P/R4RK1 w - -|f2f3 g4h5 g3f4
2009|6|f3f4|8/6pk/3q3p/8/5Q1P/6PK/8/8 b - -|d6f4 g3f4 h7g6 h4h5 g6h5 f4f5 h5g5
2009|M2|g8g7|r2q1r2/1p1b2kp/p1n3p1/7n/2BN3b/1P2P3/PBP3PP/R4RK1 w - -|d4f5
2009|M6|g3h4|8/8/3Q1pp1/7p/1p5k/4PP2/4K3/1q6 w - -|d6h2 h4g5 h2f4
2010|5|g4h2|8/8/3p4/2PPp3/4Pp2/5K1k/3N3n/8 w - -|f3e2 d6c5 d5d6
2010|D5|f8e8|4k3/6pp/P7/1n3p2/1P6/3K4/5PPP/8 w - -|d3c4 b5c7 b4b5
2010|Mc|g2g3|r4rk1/5p2/pb1p1P1Q/1p2p3/2p1Pnq1/2PP1NP1/PPB2P2/R3R1K1 b - -|g4g3 g1f1 g3f2
2010|M|f3f4|8/3R4/3pN2p/3P2pk/4PP2/4n1K1/1r5P/8 b - -|e3f1 g3h3 g5g4
2010|M|h2g3|2k5/Qpp3pp/4p3/4n2r/1P6/6Pq/PBPNR3/R5K1 b - -|h3h1 g1f2 e5g4
2010|a|a7f2|2Q2bk1/5ppp/8/p3p3/4Pn2/1B3N1P/5qPK/8 w - -|b3f7 g8f7 f3e5 f7g8 c8c4 f4e6 c4e6 g8h8 e5f7 f2f7 e6f7
2010|d|g6f5|4Q3/6p1/1p5p/1PpPNk2/2P5/7P/5PPK/q3q3 w - -|e8e6 f5e4 e5f3
2010|m|g6f6|8/4R2p/pr1k1q2/1p4P1/1P5P/PQ1p4/2p5/6K1 w - -|b3d3 d6e7 g5f6
2010|qD|h4h5|8/8/1p6/2p2kpP/PpP1p3/1P2P3/5K1b/6N1 b - -|h2g1 f2g1 g5g4 g1g2 f5g5 g2g3 g5h5 g3f4 h5h4
2010|s4|f3d5|4b3/8/6k1/2pB1pP1/1pPp1K2/pP1P4/P7/8 b - -|e8a4 b3a4 b4b3
2011|3|f2g2|8/6p1/6Rp/3pP3/7k/5p1P/6r1/6K1 w - -|g6g2 f3g2 e5e6
2011|Mf|c5d3|r6r/1pp5/3k2pp/p3R3/2P5/3n4/PP3PPP/4R1K1 w - -|e5d5 d6c6 e1e6
2011|M|d8f6|r6r/p5Q1/2n1Pq1p/3pkP1B/2p1p3/b1P5/P5PP/R4RK1 w - -|g7g3
2011|ac|g8g7|2r5/p1q2rkp/1p2Q1n1/8/3P4/2P5/PP3P2/2K3RR w - -|h1h7 g7h7 e6g6 h7h8 g1h1 f7h7 g6f6 c7g7 h1h7 h8h7 f6f5
2011|e|f2e2|r6k/pbp4r/1p1p3q/8/3P1Pp1/2Q3B1/PP1NR1P1/R5K1 b - -|h6h1 g1f2 h1g2 f2e1 h7h1 d2f1 g2f1 e1d2 f1a1 d4d5 h8g8
2011|f|f7f2|6k1/pp1b3p/1q2p1p1/1P1pP1Q1/P7/B5P1/1Rr2r1P/5RK1 w - -|b2c2 f2c2 g1h1 c2f2 f1f2 b6f2 g5d8 d7e8 d8e8
2011|p|d2a5|2r2b1k/p7/1p4p1/B2q1p2/Q2PpP1p/1P2P1P1/P5BP/5RK1 b - -|b6b5 a4b4 f8b4
2012|D6|c5e5|8/8/5q2/P3Q3/2KP1pk1/8/8/8 b - -|f6e5 d4e5 f4f3 c4d3 g4g3 e5e6 f3f2 d3e2 g3g2
2012|M|e6d5|r7/6R1/2R4p/pP1kp3/1b2Nn1P/1N3q2/1PP5/1K6 w - -|e4f6
2012|Ps|a8e8|4r1k1/p5p1/1p1P1nqp/2p1Q3/P7/5P1P/1P5B/4R2K w - -|e5e8 f6e8 d6d7 e8f6 d7d8q
2012|x|g4e5|1r4k1/2r2pnp/4p1p1/1B1pNnq1/pP1P4/P1P5/2R1QPPP/2R3K1 b - -|f5d4 c3d4 g5c1 c2c1 c7c1
2012|zqD1|c5c4|8/pp4pp/8/4k1P1/PPp1Pp1P/2P2K2/8/8 w - -|h4h5 g7g6 h5h6 b7b6 b4b5
2012||c8c7|5rk1/p1r1bppp/1pN1pn2/8/3B4/1P2P3/P4PPP/2R2RK1 w - -|d4e5 c7b7 c6e7 b7e7 e5d6 e7d7 d6f8
2013|2i|a1c1|r1b3k1/1p3ppp/p7/2q1p3/3nP3/3BKP2/P2Q2PR/2R3N1 b - -|d4f5 e3e2 f5g3 e2d1 c5g1
2013|MsL|e8e5|6rk/pp5p/6b1/2p1rPN1/3p4/4q3/6RQ/5KR1 w - -|h2h7 g6h7 g5f7
2013|c|e5e6|8/8/R3P3/6p1/3P1pk1/4p3/2r2PK1/4B3 b - -|f4f3 g2g1 c2c1 f2e3 c1e1 g1f2 e1e2
2013||b6b2|r4r1k/pp1b1ppB/2n1pb2/6N1/3p3P/2P5/Pq3PP1/RN1QK2R w KQ -|d1h5 f6g5 h4g5 b2c1 e1e2 c1h1 h5h1
2014|eadrs|g7d4|1r3rk1/8/p3p3/2Pb3Q/3bq3/4B3/PPRK1P2/4R3 w - -|e1g1 d4g7 g1g7 g8g7 e3h6 g7h8 h6f8
2015|1|c4b4|8/8/8/8/pK5p/P1P4P/6k1/8 b - -|g2h3 c3c4 h3g4 c4c5 g4f5 c5c6 f5e6 c6c7 e6d7 c7c8q d7c8
2015|1|d7d6|8/8/pKpk2p1/5p2/1PP1p1p1/4P1P1/6P1/8 w - -|b6a6 g6g5 b4b5 d6c5 b5b6
2015|afs|f7g7|2r5/6k1/3q2p1/p1p3Np/1b2Q3/1P2P1P1/P4PKP/8 w - -|e4b7 c8c7 b7c7 d6c7 g5e6 g7f6 e6c7
2015|qD|f8g8|r2q2rk/pb1pb3/4p1QB/3pP3/8/2P5/PP4PP/R4RK1 w - -|g6h5 d8e8 f1f7 e8f7 h5f7 e7c5 g1h1
2016|3|d2d5|6k1/5p1p/4p1p1/p1Rr4/P7/1PK3P1/8/8 w - -|c5d5 e6d5 b3b4
2016|MdP|f8e7|3r4/1p2k1PR/5N2/1P1p2P1/4p3/6PK/4q3/q7 w - -|g7g8q e7d6 g8d5
2016|Mvf|b7c7|4B2k/p1Q3pp/2R5/4q3/6P1/P4b1P/1P3P2/6K1 b - -|e5e1 g1h2 e1f2
2016|M|f7e8|1n2k3/4p2p/2p1N1p1/6P1/1r6/r1p5/P4R2/4R1K1 w - -|f2f8 e8d7 f8d8
2016|e|g7f6|7r/pp1q1p2/2p2k2/3p1rb1/6Q1/2P1R1P1/PP3P1P/4R1K1 w - -|g4d4 f6g6 d4h8
2016|gf|b2c4|2r2rk1/pppR1ppp/8/5N2/2n5/2P2R1P/P5P1/6K1 w - -|f5e7 g8h8 e7c8 c4e5 d7c7 e5f3 g2f3
2016|vf|g1g2|7k/6p1/p4q1p/4P3/1PB5/P3Q1P1/5PKP/3r4 b - -|f6c6 e3f3 d1g1 g2g1 c6f3
2017|1|c6c5|8/8/pp5p/2pk4/PPp2K2/2P4P/8/8 w - -|b4b5 a6b5 a4b5
2017|df|e3e5|4q1k1/pp4Bp/5Pp1/2ppr3/5Q2/3P3P/PP2r1PK/1R6 w - -|f6f7 e8f7 g7e5 f7f4 e5f4
2018|3|d2d4|8/3r1p1k/3P1Kp1/4R1Pp/p2R1P2/1p6/1P4P1/5r2 b - -|a4a3 b2a3 b3b2
2018|M|d7d8q|3Q4/8/1p6/p2Rpk2/P4p2/2P2Pr1/1P2B1Pq/3R1K2 b - -|h2h1 f1f2 g3g2
2018|gd|e3d4|5r1k/4n1pp/p4b2/1p1p3q/3Bp3/PQP3PP/1P3P1K/3RR3 b - -|f6d4 c3d4 f8f2 h2g1 f2f3 e1e3 f3e3 b3e3 h5d1
2018|h|d8g5|1n2k2r/1b1r1pp1/p3p2p/1p4q1/8/P1N3Q1/1P3PPP/1BR1R1K1 w k -|g3b8 e8e7 b8g3
2018|kcs|d2f4|2rq1rk1/4p1bp/p3p3/3pP3/3Q1Bn1/1PN5/P5PP/2R1R1K1 b - -|f8f4 d4f4 d8b6 g1f1 c8f8
2019|4|c3a5|8/7p/1B4p1/bk3p2/5P2/5KPP/8/8 w - -|b6a5 b5a5 f3e3 a5b6 e3d4 b6c7 d4e5
2019|M2L|f1d1|3r1rk1/p5pp/1p2pn2/2P5/8/BP2P2Q/P1P3PP/3R2K1 b - -|d8d1 g1f2 f6e4 f2e2 e4c3
2019|M|c5e7|r4r2/pppbb1pp/n1k1p3/3nP1B1/1P6/P2B1N2/K1PN2qP/R4R2 w - -|f3d4 c6b6 d2c4
2019|c|g4e2|r2qr1k1/ppp3p1/2np2Qp/8/2PP4/2P3P1/P3b2P/R1B2RK1 w - -|f1f7 d8f6 f7f6
2019|gv|b1a2|2r5/3k4/3p3p/5pp1/pP6/1r2N1P1/K1R1R1P1/8 b - -|b3e3 e2e3 c8c2
2019|k|f6f5|r2b1rk1/1b4pp/pp6/5p2/1P6/2BBR3/P2R1PpP/6K1 w - -|d3c4 g8h8 d2d7
2020|Mr|e3f4|8/4kr2/6Q1/3pPR1p/3P1KpP/q5P1/8/8 b - -|a3c1
2020|Ms|f8g7|3R4/1b2rBkp/p4bpN/2q5/p3ppQ1/P1P5/1P4PP/7K w - -|d8g8 g7h6 g8g6 h7g6 g4g6
2020|i|g7f6|Q3n3/p2q1k2/P4b1p/2p2p1P/1pPp1Pp1/1P1P2N1/3B1K2/8 w - -|a8b7 e8c7 b7a7
2020|zq1|e6e7|8/4k3/1p3p2/pP4p1/P3K1P1/8/6P1/8 w - -|e4d5 e7d7 g2g3 d7e7 d5c6
2021|5|d4e5|1N6/2n5/p7/P3Kp2/1P2p3/2P2k2/5P2/8 b - -|f3f2 b8d7 e4e3
2021|Md|c6c7|6k1/p1P4p/5p2/6p1/PR1N4/4PPK1/3r2PP/5b2 b - -|d2g2 g3h3 g2g1
2021|Mh|g2g3|4k3/8/3Q4/2pPpP1p/2Pn3P/1p1P1qRK/1P6/7B b - -|f3h1
2021|g|a8g8|6rk/2p1R1pp/1p1p1r2/pPn4q/P1P5/2Q2p2/3B1P1P/6RK w - -|e7g7 g8g7 c3f6
2021|kd4|c3b3|8/7p/4b3/1p1k1p2/1P2pP2/1K4P1/4B2P/8 b - -|d5d4 b3c2 e6c4 e2c4 d4c4
2021|m|f5c8|2Br4/5k2/p7/1pbrp3/8/3R3P/PPP3P1/2KR4 b - -|d5d3 d1d3 d8c8
2022|Mrs|c8b7|1r1n3k/pbq1r1b1/1p5p/2pB2NQ/2PpPP2/3P3P/PP6/R3R1K1 w - -|h5g6 h6g5 g6h5 g7h6 h5h6 e7h7 h6f8
2022|gc|h2g2|r1r3k1/p2q2b1/3Pp1pp/pP2Pp2/2B4P/P4b2/1B1Q1PR1/2R2K2 b - -|c8c4 c1c4 d7b5
2022|i|g6g7|3r4/4ppk1/8/1p1bR3/5QP1/q1r4P/P4P2/R5K1 w - -|f4g5 g7f8 g5h6 f8e8 h6h8 e8d7 e5d5
2023|Mh|g3h2|8/1b4k1/p3P1p1/1p3pN1/2pp4/P2Pn3/1PP1RK1Q/4R2q b - -|h1h2
2023|Ps3|f1f2|8/4kp2/2rp3R/8/1pP1P2P/pP2K3/P4Rr1/8 b - -|g2f2 e3f2 c6c4 b3c4 b4b3 a2b3 a3a2 c4c5 a2a1q
2023|adfr|g1g4|r3k2r/1pp2p2/p2p4/3Pp3/P3P1R1/2N4n/1PP4N/R6K b kq -|h3f2 h1g2 h8h2 g2h2 f2g4
2023|c6|e1e4|8/6pk/7p/2p1p3/P3q3/7P/KQ6/8 w - -|b2b1 e4g6 b1g6
2023|p|f6f5|4r1k1/2p1rppp/1pQb4/p2P1p2/4q3/2B1P2P/P4PP1/2RR2K1 w - -|d1d4 e4e5 d4f4 e5f4 e3f4
2023|r7|b3b4|6r1/3k4/6r1/2Q5/1P6/5K2/1P6/8 b - -|g6f6 f3e4 g8e8 e4d3 f6d6
2023|v3|f5e4|8/ppp3R1/5p1p/8/4kPP1/2r5/P3r2P/5RK1 w - -|g7e7 e4d3 f1f3 d3d4 e7d7 d4e4 f3c3
2023||f8f7|1b6/4Rr1k/3q4/p1p3QP/P2p1r2/1P3p2/2P2P2/4R1K1 w - -|e1e6 f4g4 g5g4 d6h2 g1f1 h2h1 g4g1 h1g1 f1g1 f7e7 e6e7
2024|4|d7e6|8/5k2/4b2p/2pB1p2/2P2KpP/3P2P1/8/8 w - -|f4e5 e6d5 c4d5
2024|MW|d7e5|6k1/p5pp/2B2pb1/2p1n3/2P3Q1/7P/PP3PPK/4q3 w - -|g4c8 g8f7 c8e8
2024|Pq1|d5e6|8/p7/1k2Kp2/1P2p2p/4P2P/5P2/8/8 b - -|b6b5 e6f6 a7a5 f6e5 a5a4 e5d4 b5b4 e4e5 a4a3 d4d5 a3a2 e5e6 a2a1q
2024|q1|a7a6|8/1p6/p1p5/4p1pK/PP3k2/3P1P2/7P/8 w - -|a4a5 f4f3 h5g5 e5e4 d3e4
2024|va|h5g6|1r4k1/5p2/p3pPP1/3bP3/q2Pp3/2R1B3/1P4Q1/1K2R3 b - -|a4a2 b1c1 a2a1 c1d2 b8b2 c3c2 b2c2 d2c2 a1a2
2025|Mas|g1g2|1b3r1k/6p1/8/2R1qr1p/2Q5/1P2B1Pn/1PP2PKN/5R2 b - -|f5f2 e3f2 f8f2 g2h1 f2h2 h1h2 e5g3 h2h1 g3h2
2025|MsB|a1b1|rnb2rk1/pp3ppp/2p5/8/3qP3/1BbP2B1/P1P3PP/1RQK2NR b - -|d4g1 h1g1 c8g4
2026|D6|g8f8|2Q2K2/8/6q1/4p3/1P2k3/8/1P6/8 b - -|g6f5 c8f5 e4f5 b4b5 f5e6
2026|MasH|c3b1|r4rbk/7p/3p1ppQ/2pP4/1nB1P3/1P3PN1/1P6/qNKR3R b - -|a1b2 c1b2 a8a2 b2c3 a2c2
2026|MsL|h2h3|7r/p5k1/2p4r/2PnpBn1/N3N3/4bP1P/PP4P1/3R1R1K b - -|g5h3 g2h3 h6h3 f5h3 h8h3 h1g2 d5f4
2026|Ms|f7e6|2r4k/6p1/3BQ3/p3P1q1/P7/3P2Pp/1P5P/5RK1 b - -|g5e3 g1h1 e3f3 f1f3 c8c1 f3f1 c1f1
2026|Mxfs|d6c5|5rk1/pp1nRrp1/2p1R2p/2qp3N/P7/2Q5/1P3P1P/6K1 w - -|c3g7 f7g7 e7g7 g8h8 e6h6
2026|PqD1|b7b6|8/6p1/1pp5/5kP1/2PK4/P7/8/8 w - -|a3a4 c6c5 d4d5 f5g5 d5c6 g5f4 c6b6 g7g5 a4a5 g5g4 a5a6 g4g3 a6a7 g3g2 a7a8q
2027|M2|f2e2|1k6/1pp3p1/p5p1/2q5/3n1B2/P2P4/1PPQR1P1/R5K1 b - -|d4f3 g1h1 c5h5 f4h2 h5h2
2027|Mdf|f3h2|1r2k1r1/pb1pp2p/7p/p1P1bP2/1P6/P1PQ4/3N1PPN/R4R1K b - -|b7g2 h1g1 g2f3 h2g4 g8g4
2027|MsC|b6b2|4r1k1/1p4pp/p1bBp1n1/3pP3/8/2N2Q2/PqP3PP/5R1K w - -|f3f7 g8h8 d6f8 e8f8 f7f8 g6f8 f1f8
2027|MvsB|g2h2|3bk2r/3n1p2/1p1Qp1p1/pP2P3/4BP2/B3K1Pp/7q/8 w k -|d6e6 f7e6 e4g6
2027|M|e7d6|r1bq1r2/1p4Q1/p1pkp3/6N1/2Pp1pP1/8/PP6/R5K1 w - -|g5e4
2028|2dfP|h8h7|2r5/kp3R1r/P1bqp3/2bp4/8/8/6PP/R6K w - -|a6b7 c5a3 b7c8n a7b8 c8d6 h7f7 d6f7
2028|3|d2d4|8/p3kpp1/4p1p1/1p6/2rR1PP1/P1P4P/1P6/6K1 b - -|c4d4 c3d4 e7d6 g1f2 d6d5 f2e3 d5c4 e3e4 c4b3 e4e5 b3b2
2028|Mds|d4e6|1k1r3r/ppq5/2p1Npp1/3pn3/4P1B1/2P5/PP3BPP/R2Q1RK1 b - -|e5f3 g2f3 c7h2
2028|fh|h8g8|b3r1k1/4R3/1p5p/2p1B3/4r1P1/P7/6KP/4R3 w - -|e7e8 g8f7 e8a8
2028|h|d6h2|r1bq1rk1/1ppn1ppp/p4n2/3p4/3P4/P1NBP3/1PQ1NPPb/R1B2RK1 w - -|g1h2 f6g4 h2g3
2028|ia|g3h4|5rk1/2pq3p/1p1n1Rp1/p1nP2B1/4p2b/1PQ4P/P5B1/6K1 w - -|f6f8 g8f8 c3h8 f8f7 h8h7
2029|Ms|a1d1|6k1/2R2pp1/p3p2p/4P3/3r2PP/1P3Bn1/P6r/3RK3 b - -|d4e4 f3e4 h2e2
2029|Mvs|f6g4|4rn1k/R1R4p/6pP/4N3/1r4n1/8/5PP1/6K1 w - -|c7h7 f8h7 e5g6 h8g8 a7g7
2029|M|a8f3|6k1/6p1/1b4Np/1pp2R2/3p1P2/1PP1rqPK/P1Q5/8 w - -|f5f8 g8h7 f8h8
2029|f|f2a2|3r2k1/p1p1qpp1/1pB4p/1P6/P3N3/3rPP2/Q5P1/R5K1 b - -|d3d1 a1d1 d8d1 g1f2 e7h4 e4g3 h4b4 f3f4 d1d2 a2d2 b4d2
2029|r|e8c8|2R5/8/8/8/8/2Pkpp2/2b5/4K3 b - -|f3f2 e1f1 d3d2 c8d8 c2d3 d8d3 d2d3
2029|x|e5e1|3r3k/p5pp/1p6/2b5/3r4/1BQ2P1P/PP1p1RP1/3Rq2K w - -|d1e1 d2e1b c3e1 d4d1 b3d1
2029|zqD3|b4c4|8/1pr5/p7/4k2p/P1R1p1pP/2K1P1P1/5P2/8 b - -|c7c4 c3c4 b7b6 c4c3 e5d5
2030|Ms|d4d3|7k/pp3Rr1/6rp/3P3N/6P1/P2Q1PK1/1P2q2P/3R4 b - -|g6g4 f3g4 g7g4 g3h3 e2g2
2030|M|e7f7|3r2k1/1R3R1p/6p1/p3N3/8/P4P2/2r1n1PP/5K2 b - -|e2g3 f1e1 c2e2
2030|Pq1|b5c6|8/8/2K1k3/4P1pp/1P6/7P/8/8 b - -|g5g4 h3g4 h5h4 b4b5 h4h3 b5b6 h3h2 b6b7 h2h1q
2030|hD|h4g6|r3r1k1/ppp2p1p/3q2NQ/n7/2BP4/2P4P/P4PP1/R3R1K1 b - -|a5c4 g6e7 e8e7 h6g5 g8f8
2030|xc|g3d3|2rr2k1/4nppp/p2Bp3/1pPn4/1P1R1PP1/P2Q3P/2q1N1K1/R7 b - -|d5f4 d6f4 c2d3 d4d3 d8d3
2030||a7b7|3r1rk1/1Qp2ppp/3b3q/8/8/2P3Pb/PB2PPB1/R4RK1 b - -|d8b8 b2c1 b8b7 c1h6 h3g2 g1g2 g7h6
2030||e5e6|5r1k/pp4qp/4P1p1/5rb1/3P4/PQ4PR/BPR3K1/8 b - -|g7d4 b3c3 f5f2 c2f2 f8f2 g2g1 d4c3 b2c3 f2a2
2031|Mks|a5a6|8/pb1Q3p/kp2rq2/8/NP2p3/P6P/2P5/3R3K w - -|a4c5 b6c5 d7a4 a6b6 a4a5 b6c6 a5c5
2031|M|f2f3|r2k3N/ppp2Qpp/1b1p4/1P1N4/6q1/B4P2/P1PPK2n/R7 b - -|g4c4 d2d3 c4c2 e2e1 b6f2
2032|5|c4b4|8/7p/8/6PP/1k6/3n4/1pK1N3/8 w - -|g5g6 h7g6 h5g6 d3f2 g6g7 b2b1q c2b1
2032|P|a4h4|5Q2/1b3p1k/2pP1qpB/1pPn4/7r/7P/4BPPK/8 w - -|d6d7 h4h6 d7d8q f6d8 f8d8
2032|eDrs7|c4b5|2k5/R7/1p4p1/1q3p2/8/2Pp4/PK6/7R w - -|b2a1 b5e5 h1h8 e5h8 a7a8 c8c7 a8h8
2032|fr|f2f4|5r2/1p3pk1/2p3p1/3r3p/2BPpP1q/P1Q1P3/1P6/3R1RK1 b - f3|e4f3 f1f3 d5g5 g1f1 h4h1 f1e2 g5g2 f3f2 g2f2 e2f2 h1d1
2033|3|c5c6|8/6p1/2R1pk2/5p2/2P2K2/6P1/5P2/2r5 b - -|c1c3 c6e6 f6e6
2033|Mq|e3f4|8/6kp/R1B1b1p1/5p2/P4K2/r5P1/7P/2R5 b - -|g7f6 h2h4 h7h6 c1c3 a3c3 g3g4 g6g5 h4g5 h6g5
2033|M|f4e5|4kb1r/pQ2pp1p/2P5/1B2K1p1/4n1b1/8/PPP3PP/R1B1r1NR b k -|f8g7 e5d5 g4e6
2033|c|h2e5|3r2k1/pp1q1p2/2p3r1/3pB1bQ/3P4/2P5/PP4P1/R4RK1 b - -|g5e3 f1f2 g6h6 h5f3 e3f2
2033|v|g7g6|r2qkb1r/ppp1pp2/4n1pp/5b2/3P4/4PQ2/PP1N1PPP/2R1KB1R w Kkq -|f1b5 c7c6 b5c6 b7c6 f3c6 d8d7 c6a8
2033|xh|d1d6|3r2k1/5ppp/p2R1q2/1p6/1Pb5/P3QBP1/5P1P/R5K1 b - -|f6a1 f3d1 a1d1 d6d1 d8d1 g1g2 c4f1
2033||d5e5|8/5kp1/4p2p/1P2r2P/B7/P7/K4P2/8 w - -|b5b6 e5d5 b6b7 d5d8 a4d7 d8b8 d7c8 b8b7 c8b7
2033||h8h2|3r4/p2nkpB1/1p2p3/2p3P1/6n1/8/PPP3Br/2KR3R w - -|h1h2 g4h2 g7f6 d7f6 g5f6 e7f6 d1d8
2034|gm|e4d5|2rq1rk1/pb2npbp/1p4p1/3Pn3/3N4/1PN1BP2/P3B1PP/2RQR1K1 b - -|c8c3 c1c3 e7d5
2035|7|g8g5|8/p3Q3/1p6/3p2r1/6Pk/6r1/PP5K/8 w - -|e7g5 h4g5 h2g3 d5d4 g3f3 d4d3 f3e3 d3d2 e3d2
2035|Mas|d4e4|6kr/1p2Qp1p/pq1p2p1/4n1P1/4r3/N7/PPP4R/2K4R w - -|e7e8 g8g7 e8h8 g7h8 h2h7 h8g8 h7h8 g8g7 h1h7
2035|Mc|d2d1q|7k/5pp1/3R3p/1P6/4p3/2Q4P/4bPPK/3q1q2 w - -|d6h6 h8g8 c3c8 d1d8 c8d8
2035|Md|h5h4|8/pp5p/4ppp1/2P5/4PQPk/5P2/3rq3/1R4K1 w - -|g4g5 h4h5 f4g4
2035|df|e7e8|4R1rk/1pp5/3q3r/pPp3QB/7P/6P1/PP3b1K/4R3 b - -|d6g3 g5g3 f2g3 h2g2 g3e1 e8g8 h8g8
2036|6|f2f3|8/8/5pk1/3q3p/8/4QP1P/6K1/8 b - -|d5g5 g2f2 g5e3 f2e3 g6g5 f3f4 g5h4
2036|Md|g8h8|2r4k/ppqn3p/b3Q1pP/5nN1/8/1P4P1/P4PB1/6K1 w - -|g5f7 h8g8 f7d8 g8h8 e6e8 d7f8 e8f8
2036|P3|e5e8|4R3/8/7P/8/1kr1p3/p3P3/6P1/5K2 b - -|a3a2 e8a8 c4c1 f1f2 a2a1q
2036|fs|g3f5|5rk1/6pp/p1Rpq3/1p2pN2/3pP3/1P3r1P/P2Q1PK1/3R4 b - -|f3f5 e4f5 e6d5 f2f3 d5c6
2036|kD|h4h3|r7/8/3p1kB1/p3pP2/1p4b1/3PB2q/2PK1P2/1R4R1 w - -|g1g3 h3h4 b1g1
2037|McE|d4g1|4r1k1/pp3pp1/7p/3P3q/1PP1n1n1/5N2/PQ4PP/4R1BK b - -|e4g3
2038|M2as|f4h6|2kr2r1/1p1n1p1p/P1p2p1B/8/2PNb3/8/1P2BPPP/R4RK1 b - -|g8g2 g1h1 g2g1 h1g1 d8g8 h6g7 g8g7 e2g4 g7g4
2038|M2|f7g6|r4rk1/pppq2bn/2n3pp/3N4/2Bp3P/4P3/PP3PP1/R1B2RK1 w - -|d5e7 g8h8 e7g6
2038|Mcfs|f6g5|r1bN2r1/pp1n4/2p1R2p/3p2k1/1b5N/8/P4PPP/2KR4 w - -|d8f7 g5h4 d1d4 g8g4 e6h6
2038|M|f2b2|8/8/4R1pp/2p3k1/p1P1B3/6KP/1r6/5r2 w - -|h3h4 g5h5 e4g6
2038|M|f7e7|rn1q1bnr/1p1bk1p1/4p2p/1P1pP2Q/p7/2PB4/P4PPP/RNB1K2R w KQ -|c1a3
2038|cPs|c6d6|5nk1/p4pp1/3R3p/3n1P2/4p3/R7/P5PP/3r1BK1 b - -|e4e3 d6d5 e3e2 d5d1 e2d1q
2038|d|d5b4|2q3k1/p1r2p2/3p2p1/4p2p/1NPbP3/1P3BP1/P1R1QnKP/2R5 b - -|c8h3 g2g1 f2e4
2038|f|c3d5|rn1qk2r/1b3pp1/p3p2p/1p1NP3/3NB3/P7/1PP3PP/R2QK2R b KQkq -|d8h4 e1f1 h4e4
2038|ir|f2g3|5r2/pb3Pkp/4P1p1/8/Bpp5/2P1P1KQ/P2q3P/R4R2 b - -|d2e3 g3h4 g6g5 h4g4 e3e6
2038|pq|a4b4|5rk1/p1r2pp1/1np1p2p/8/1RpP4/2P3P1/PP3PBP/R5K1 b - -|f8b8 b2b3 a7a5 b4b6 b8b6
2039|M1|h7h6|8/p7/6pp/P4p1k/5K2/6PP/8/8 w - -|a5a6 g6g5 f4f5 g5g4 h3g4
2039|M|e4f6|R7/1r3npk/3pBn1p/1b1Pp2P/8/4N3/6P1/6K1 w - -|e6f5 g7g6 f5g6 h7g7 e3f5
2039|imD|a1a7|r4rk1/Rpp2ppp/8/1q6/3Q4/5N1P/1P4P1/4R1K1 b - -|c7c5 d4e4 a8a7 f3g5 g7g6
2039|v|d6d5|2r2r2/1p2p2p/1Bk3p1/p2p4/2BPR3/1P5P/P5P1/6K1 w - -|e4e6 c6d7 c4d5 f8f5 e6e5 f5e5 d4e5
2040|7|h6g5|5Q2/1p6/2p3p1/3p2kr/4p3/8/6K1/8 w - -|g2g3 h5h1 f8f4 g5h5 f4e5
2040|D|b3g8|6Br/2p1k3/p1P5/1pN1p3/4R1b1/2P5/PP1b1P2/R5K1 b - -|g4f3 e4e5 e7d6 c5e4 d6e5 e4g3 h8g8
2040|Mc|e7f6|r1bq1k1r/p1pp2pp/1p1n1b2/1P2N3/4n3/BQP5/P2P1PPP/RN2K2R w KQ -|b3f7
2040|M|g4f4|8/4p2Q/3q2p1/p5P1/2B2k2/5P2/3b2K1/8 w - -|h7h4 f4f5 h4g4 f5e5 g4e4
2040|f|f5g7|3Rr1k1/1p3Nnp/6p1/p1pRN3/2P1q3/1P5P/P4P2/5K2 w - -|f7h6 g8f8 e5d7 f8e7 d8e8 g7e8 d5e5 e4e5 d7e5
2040|h|b2e5|3q1r1k/4Rpbp/1ppp1np1/p2PB3/1PB2N2/P4P2/2P1QP1P/6K1 b - -|d8e7 e5f6 e7f6
2040|r|f2e3|3rk1nr/ppq2ppp/2n5/7b/8/2N1PN1P/PPPB2P1/R2QKB1R b KQk -|c7g3 e1e2 c6e5 c3e4 h5f3 g2f3 g3f3
2040|r|h3g4|7r/1pp2pk1/3p1p2/3P1P2/2q3Pr/6N1/PP3QK1/R6R b - -|c4d5 f2f3 h4h2 h1h2 h8h2 g2h2 d5f3
2040|zq6|h2f4|8/8/5kp1/4p3/5q1p/3PQ2P/4P3/4K3 w - -|e3f4 e5f4 e1f2 f6e5 f2f3 e5f5 d3d4 g6g5 d4d5 g5g4 h3g4
2041|2a|f6f5|r7/7p/8/3kpR2/p2p2P1/1Pb5/K1P1R2P/8 b - -|a4b3 a2b3 a8b8 b3a4 d5c4 e2e5 b8a8
2041|D7|f4f8|5q2/3P4/3K2k1/3RP3/1p6/5P2/8/8 w - -|d6c7 f8e7 c7c8
2041|MdU|e3e2|6k1/2R2p1p/8/2b1N3/2P3p1/3P4/1rn1KPPP/4R3 b - -|c2e3
2041|d|c4b5|kr6/pbqr1p2/4p3/1Bp1Pp1p/1n5P/R4NP1/PP2QP2/1KR5 b - -|b7e4 b1a1 b8b5
2042|Mr|d2e1|1k6/4R3/1pQP3n/pPb2b2/P1P5/7p/6r1/4K3 b - -|c5b4 e1d1 f5c2 d1c1 b4a3
2042|Ms|b4c5|Q3R3/2p3pk/2p5/2K2p2/2PP4/2B2q2/8/1r6 b - -|b1b5 c4b5 f3c3
2042|M|b6f2|2r1r3/pp2ppk1/2np4/7R/4PPp1/P1N5/1PP2q2/2K4R w - -|h5g5 g7f6 h1h6
2043|1|e4d5|8/pp6/5k2/3K2pp/8/1P4PP/1P6/8 b - -|f6f5 b3b4 h5h4 g3h4 g5h4 b4b5 f5f4 b5b6 a7b6
2043|6|g1f1|k7/q4p2/4p1p1/1P2P2p/Q2p3P/1Pp5/2P2PP1/5K2 b - -|a7a4 b3a4 d4d3 c2d3 c3c2
2043|7|h7g8|6k1/6p1/7p/5Q2/p6r/P4P2/KP6/2r5 w - -|f5d5 g8h7 d5d3 h7h8 d3d8
2043|Md|g3f4|5k2/4bp2/6P1/3PQ3/1pP1BKbr/1r6/8/7R b - -|g4h3
2043|Ms|h6g7|8/p4pkp/2p3p1/2Np4/3P1Q2/1K3R2/r5qP/8 w - -|c5e6 f7e6 f4f8
2043|M|e2d3|6k1/pp4p1/2pp4/4p1bP/4P3/BPNK4/P1P4r/5R2 b - -|h2d2 d3c4 d2d4
2043|d|c6e5|1r1q4/pb3p1k/5b1B/1pp1n2Q/4P3/2P3P1/PP5P/R4NK1 w - -|h6f4 h7g8 f4e5 f6e5 h5e5
2043|d|f7f6|1q6/3Q3p/2p1pkb1/2B1b3/PP6/6P1/5KP1/8 w - -|c5e7 f6g7 e7d6 g7h6 d6b8
2043|gc|b5d6|4r1k1/3n1pp1/3N2bp/8/6P1/P2P3P/2r1BP2/1R2RK2 b - -|e8e2 e1e2 g6d3 b1e1 d7e5 d6f5 e5f3
2043|h|c7c6|Qn2k2r/p4ppp/2p5/1B1p4/5P1q/4b1n1/PP5P/RN2K2R w KQk -|a8b8 e8d7 b8b7
2043|i|g7f7|5r2/p3qk2/2p2p2/2pp1Rp1/6P1/1P5Q/1PP1r3/3K3R w - -|h3h5 f7e6 d1e2
2043|kc|a5c3|r1bq2k1/1p3ppp/p1n2n2/2Q5/3N4/PBb1rP1P/1PP3P1/2KR3R w - -|d4c6 d8e8 d1d8
2044|D6|e1c3|8/8/8/3Q2pp/2P2p1k/2q5/5PK1/8 w - -|d5f3 c3f3 g2f3 g5g4 f3f4 h4h3 c4c5
2044|M|b5d6|4r1k1/5rbp/3N2p1/p1pP4/P1P1p2P/1P2K1P1/4R3/3R4 b - -|g7h6
2045|M3|h3h2|1R6/8/5p1r/2R2P2/k1p1p3/2P5/r6p/2K5 w - -|b8b4 a4a3 c5a5
2045|Ms|g8g5|2b2q1b/3p1B1k/1r1P1p1p/p4PrQ/1p5N/3R4/PPP3PP/1K6 w - -|h5g6 g5g6 f5g6 h7g7 h4f5
2045|g|a1b1|1rbqnrk1/p6p/2Bp2p1/4b3/2P5/2NP2P1/PB3P2/1R1QR1K1 b - -|b8b2 b1b2 e5c3
2045|i|a3a4|5k2/1p2R3/6p1/8/KQ6/1P1p4/8/2q5 b - -|c1a1 a4b5 a1a6 b5c5 f8e7
2045|qD1|h7h6|8/6p1/4K2p/k7/7P/8/8/8 w - -|h4h5 a5b5 e6f7 b5c5 f7g7 c5d6 g7h6 d6e7 h6g7
2045|z1|h5h4|8/8/2p2kp1/1p1p4/1P1P1PPp/2P2K2/8/8 w - -|f3g2 g6g5 f4g5 f6g5 g2h3 g5f4 h3h4
2046|Mars|f7g6|8/2Q3pp/p3pnk1/7r/3B4/2PK1Q2/Pr3PP1/4q3 w - -|c7g7 g6g7 f3f6 g7g8 f6g7
2046|Mq3|f4g5|8/5pkp/6p1/1R2P1K1/6PP/r7/8/8 b - -|a3f3 h4h5 h7h6 g5h4 g6g5
2046|kcrs|f8g8|6k1/p7/1p4qp/3r1pp1/8/2Pr1PN1/PP2Q1PP/4R1K1 w - -|g3f5 g6f5 e2e8 f5f8 e8g6 g8h8 e1e8 d3d1 g1f2 d5d2 f2g3 f8e8 g6e8
2046|q|e1e3|2r3k1/2p1Rpp1/1rBp2bp/p2P3q/2PQ4/3nR1BP/P4PP1/6K1 b - -|b6b1 g1h2 h5d1 e3e1 d3e1 d4d1 b1d1
2046|x|e3d2|r4rk1/p3bppp/2p5/q2pPb2/5P2/P2B4/1PQB2PP/R4RK1 b - -|a5c5 f1f2 c5c2 d3c2 f5c2
2047|D|e3e2|5k2/5p2/1n1P2p1/7p/1BnR1P2/2P4P/2K1r1P1/8 w - -|c2d1 e2d2 d4d2
2047|Mad|h7h6|r7/2p1n1p1/r2bB1kp/3P1pP1/4pP1P/6Q1/8/4R1K1 w - -|g5h6 g6h6 g3g5 h6h7 g5h5
2047|McU|d1e2|1k3r2/1p5p/p2p4/6p1/2P1RPnq/1PN5/P3QPK1/5R2 b - -|h4h2 g2f3 h2h3
2047|Ms|c5d6|r1b2rk1/1p4pp/pB1P2q1/P2P4/1PB2p1P/1Q2pP1n/7P/R4R1K b - -|g6g1 f1g1 h3f2 h1g2 c8h3
2047|c|c3e4|r1bq1rk1/1p3ppp/p4b2/8/3NN3/4P3/PP3PPP/2RQK2R b K -|f6d4 d1d4 d8d4 e3d4 f8e8 f2f3 f7f5 e1d2 f5e4
2047|g|e6d5|3r2k1/pp4p1/2p2qbp/3p4/2PP4/3BQ2P/PP4P1/4R2K w - -|e1f1 f6g5 e3g5 h6g5 d3g6
2047|qhD|c8c5|3k4/7p/3P1p2/2rKp2P/6p1/1PP5/5P2/8 w - -|d5c5 e5e4 c5d4 f6f5 c3c4 d8d7 c4c5
2048|M|e5d5|1R1R4/1N3k1p/4r2b/2pK4/p1P2r2/8/PP6/8 b - -|f4f5
2048|M|g8f7|r7/pp3kp1/2pb1p2/8/3q1NQp/7P/PP1B1PP1/6K1 w - -|g4e6 f7f8 f4g6
2049|2|d4b3|5r1k/3P2pp/1q1p4/6Q1/2r4P/1Np5/P5P1/2KR3R b - -|b6f2 d1d2 c3d2
2049|D6|d5c4|8/6p1/7p/1Pq2p1P/2kp1P2/5QP1/4K3/8 w - -|f3c6 d4d3 e2d2
2049|D6|h1h2|8/6pk/p6p/8/2p5/2Pq1Q1P/P5PK/8 b - -|d3f3 g2f3 h7g6 h2g3 g6f5
2049|D|c5a6|4B1k1/pr4pp/n2P1p2/4p3/4b2P/P5P1/P2R3K/8 w - -|d6d7 b7b1 g3g4
2049|afs7|h5h4|8/p1r4k/5pp1/8/1Pr2P1K/5Q2/P5PP/8 b - -|c4f4 f3f4 g6g5 h4g3 g5f4
2049|a|f1e1|r6q/pp2k1r1/2np4/2p1p3/5p2/2PP2Pb/PPQB1PBP/RN2R1K1 b - -|h3g2 g1g2 f4f3
2049|ds|f3e4|8/7p/1k6/1p1n4/rp2K2P/6P1/PR1B1P2/8 b - -|b4b3 e4d5 b3a2 b2a2 a4a2
2050|Mr|c4e6|r4r1k/p4p2/3pq3/4nQR1/8/6BP/P5PK/8 w - -|g5h5 h8g7 f5h7 g7f6 g3h4
2050|M|e6d5|r4bnr/2R1pp2/p7/3k4/2p3Pp/2P1P2P/P3K1PB/5R2 w - -|f1d1 d5e6 c7c6
2050|e|h6d6|1q6/5k2/2pQ4/p2PK3/3BP3/8/7P/8 b - -|b8h8 e5f4 h8h2 f4e3 h2d6
2051|cq|e8e7|2n2r1k/2p1rq2/4b2p/1Bp1Pp2/5P1Q/1pP4P/1P1R2PK/3R4 w - -|h4h6 h8g8 d2d3 f7g7 d3g3 g7g3 h2g3
2051|mcf|e6g4|k5r1/pppN3p/8/3pP3/1P1P2Q1/P5p1/q4P1P/4RRK1 b - -|g3f2 f1f2 g8g4 g1f1 a2c4
2051||b8b1|6k1/p4ppp/b1p1p2Q/4P3/q1pPP3/6R1/4B1PP/1r4K1 w - -|g1f2 g7g6 g3h3 a4b4 h6h7 g8f8 h7h8 f8e7 h8f6 e7d7 f6f7
2052|Mc|d8d6|6k1/1pr3p1/p2rb3/4nN1p/7b/3B4/PPPK3P/5RR1 w - -|f5h6 g8h8 f1f8 e6g8 f8g8
2052|M|g6h6|8/R7/1p2pB1k/2p1P2P/5PP1/2P5/6K1/qr6 w - -|f6g5
2053|Mq3|a6b5|7r/6rP/6pR/Pp3pp1/1P6/2p1kPP1/6K1/3R4 w - -|h6h1 c3c2 h1e1
2053|Ms|h8e8|rnb1r3/kpQn2p1/p2R3p/P2p4/3p4/8/2P1BPqP/3KR3 w - -|c7b6 d7b6 a5b6
2053|c|g2f2|8/p5pk/1p3bpp/2p5/2Pp2P1/4qP2/P1P2Q1P/5RK1 b - -|f6h4 f2e3 d4e3 f1a1 e3e2
2053|gm|f8f4|3rb2k/pppq2pn/2n5/4p2p/4Pr1N/1BP2NQ1/PP3P2/R4RK1 w - -|f3e5 c6e5 g3f4
2053|h|e6e5|3r2k1/pp3ppp/8/4q3/1P1r4/8/R4PPP/1Q2R1K1 w - -|e1e5 d4d1 e5e1 d1b1 e1b1
2053|qDr|a4d7|3n4/3B4/1p1p4/2pPk3/2P2p2/1P3K2/P7/8 b - -|d8f7 a2a3 f7g5 f3g4 g5e4
2054|M2as|e5f6|2kr2r1/pp2np2/4pQ2/8/8/P1p2b2/2P1BPPP/R4RK1 b - -|g8g2 g1h1 g2g1 h1g1 d8g8 f6g7 g8g7
2054|Mds|a1c1|7r/1Q2n1k1/4P1p1/1pb3P1/8/6Pb/PP1r3P/2R1R2K b - -|d2h2 h1h2 h3f1
2054|iq3|f6f5|8/2P5/PR6/5k2/7p/6p1/2r5/6K1 w - -|a6a7 h4h3 b6b1 h3h2 g1h1 g3g2 h1h2 g2g1r h2g1
2054|qD1|a5b4|8/8/5k2/8/1p5P/2pP4/4K3/8 w - -|d3d4 b4b3 e2d3 c3c2 d3d2 f6e6 h4h5
2054|vq3|b4a4|3r4/8/R7/p3r1p1/k4p2/2P3pP/1P4P1/2R3K1 w - -|a6b6 e5b5 c1a1 a4b3 b6b5
2054|zD3|g3f3|8/8/3k2p1/5pP1/4rP2/4RK2/8/8 b - -|e4e3 f3e3 d6c5 e3d3 c5d5
2055|hD|b6e6|8/4kp2/4R3/5p2/6P1/5K2/8/8 b - -|e7e6 f3f4 f5g4 f4g4 e6e5 g4f3 e5f5
2055|m|b7e4|r4rk1/p2q2pp/1p3n2/4pNB1/1P1pb3/P2Q2P1/5PBP/2R3K1 w - -|g2e4 f6e4 f5e7 g8h8 d3e4
2055||e5c4|3q2k1/4b1p1/1r1pP2p/Qpp5/2n5/2B5/PP3RPP/5NK1 w - -|a5a7 d6d5 f2f7 b6e6 f7g7 g8f8 g7h7
2056|c|c3d4|3r2k1/p4ppp/2q5/2b5/3PRP2/3Q2P1/6KP/3R4 b - -|d8d4 d3d4 c5d4 d1d4 f7f5 d4d8 g8f7
2057|2r|e7e1|8/R7/2p4p/3b4/5P2/2P2kP1/Pr6/4R1K1 b - -|b2g2 g1h1 f3f2 a7e7 g2g1 h1h2 g1e1 e7e1 f2e1
2057|D5|e4g3|8/8/1pk2p2/3p1Pp1/PPpP2Pp/4K1nP/8/1N6 w - -|b1c3 g3f1 e3e2
2057|Mh|d6c7|1r1r4/ppk1nR2/1qp2Q1P/8/3P4/2P3b1/P5P1/6K1 w - -|f6e7 c7c8 e7e6 d8d7 e6d7
2057|m|f1c1|1r4k1/pBq1rp1p/6p1/3Qb3/8/4P1P1/P4P1P/1RR3K1 b - -|b8b7 c1c7 b7b1 g1g2 e5c7
2057|q3|a6a7|2r5/R4Rpk/8/1p4p1/1P3p2/P6P/6PK/4r3 b - -|c8c1 f7g7 h7h8
2057|vP3|d8e8|4r3/6k1/1P6/P4p1p/5p2/2P1p3/2K1R3/8 w - -|b6b7 f4f3 e2e3 e8e3 b7b8q
2058|7|g6g1|4rk2/p4r2/1p6/3Q4/3P4/2P5/PP2p2P/1K4R1 b - -|f7f1 b1c2 f1g1
2058|Mr|f8f6|2rq2k1/1b2b3/p1n1pr1Q/1p6/2pP1n1P/P4N2/1PB2PP1/1R2K2R w K -|h6h7 g8f8 h7h8 f8f7 f3g5
2058|pks|c4c3|2r2rk1/p4ppp/4bn2/3p4/Bb1P1B2/q1p1RN2/P1Q2PPP/R5K1 w - -|e3e6 f7e6 f4c1 a3a4 c2a4
2058||c5a7|2kr4/B3Rppp/b7/8/8/2P2BP1/P1K1PP1P/3r4 b - -|d8d2 c2b3 d1b1 b3a3 a6c4 f3g4 c8d8 e7d7 d2d7
2058||e4e8|3NQ1k1/2p3p1/3b3p/6q1/2Pp4/1P1P3P/6P1/7K b - -|g8h7 e8e4 g7g6 e4d4 g5d8 c4c5 d6e7 d4d8 e7d8
2059|3|e3g3|7r/8/8/6KP/p2k4/6R1/8/8 b - -|h8g8 g5h4 g8g3 h4g3 d4e5 h5h6 e5f6 h6h7 f6g7 h7h8q g7h8
2059|Ms|c6d8|3N1rk1/3P2pp/p4b2/2pR4/8/P5Q1/1rP3PP/6K1 b - -|f6d4 d5d4 b2b1 d4d1 b1d1 g3e1 d1e1
2059|M|e7g8|4k1n1/1p6/1q1pNQ2/3P4/4P1b1/6P1/5R2/q1r2BK1 w - -|f6f7
2059|Pq6|e2d2|8/8/6p1/8/2K1Q3/2P5/3k4/6q1 w - -|e4d4 g1d4 c3d4 g6g5 d4d5 g5g4 d5d6 g4g3 d6d7 d2e1 d7d8q
2059|ecs|c3c4|5r1k/5ppp/8/1N5q/2PP1b2/5P1b/PP3Q1P/R4RK1 b - -|f4e3 f2e3 h5g6 g1f2 g6g2 f2e1 g2f1 e1d2 f1a1
2059|er|b2e2|4kb1R/1p4p1/1q3pP1/3P1Q2/3p4/8/4rP2/2K5 w - -|f5c8 e8e7 c8f8 e7d7 f8c8 d7d6 h8d8 d6e5 d8e8 e5f4 e8e2
2059|e|g3h4|8/2r2k2/3Rb1p1/6r1/2p4K/2Q5/2P5/8 b - -|g5h5 h4g3 h5h3 g3f2 h3c3
2059|g|d8e7|r4rk1/p2nqpp1/1p3n1p/1Bpb4/7B/P3PN2/5PPP/R2Q1RK1 w - -|d1d5 f6d5 h4e7 d5e7 b5d7
2059|ms|d5e7|r4rk1/2q1npp1/2pNp2p/ppP1Q3/3P4/P7/5PPP/R1R3K1 w - -|d6f5 c7e5 f5e7 g8h7 d4e5
2059|q4|f4f5|8/8/8/3p1k2/P2Kb3/8/8/8 w - -|a4a5 e4c2 a5a6 c2a4 d4c5
2059|r3|c2d2|4r3/ppk4p/2p4P/2P1P1p1/4p1P1/8/PP1K4/3R4 b - -|e8d8 d2c1 d8d1 c1d1 c7d7 d1e2 d7e6
2060|D6|a8e4|8/7p/8/8/1k2Q3/1q2P1P1/2p2P1P/4K3 b - -|b4a3 e1d2 a3b2
2060|Mas|h8g7|2Q5/pp4kp/2p3p1/2q1p3/4n2P/1BP3r1/PP6/5R1K w - -|f1f7 g7h6 f7h7 h6h7 c8g8 h7h6 g8h8
2060|Ms|d8d4|5rk1/p4ppp/1p2p3/2b5/3rN2Q/5R2/Pq3PPP/5RK1 w - -|e4f6 g7f6 f3g3 d4g4 h4g4 g8h8 g4g7
2060|hD|e8e6|r5k1/pppb1ppp/3pr3/3Nn3/1PP5/P3bPPq/1B2B2P/R2Q1R1K w - -|d5e3 e6h6 f1f2
2060|q|h2g4|8/8/8/5kp1/4p1N1/4P3/4KP2/8 b - -|f5g4 f2f4 e4f3 e2f2 g4h3 e3e4 g5g4 e4e5 g4g3 f2f3 g3g2
2060||b6c5|4r3/5pkp/p2p2p1/2pP4/2n4q/P5NP/2Q2PP1/R5K1 w - -|c2a4 e8e5 a1c1 h4d4 a4c4 d4c4 c1c4
2061|Mc|e7f7|2b2rk1/R4R2/2p1p1p1/2NpP1Pp/3P1Q1P/7K/5P1N/1q5r b - -|b1f1 h3g3 h1g1 g3f3 f1d1 f3e3 g1e1
2061|Ms|f2h4|3r1k2/pp4p1/2n2pK1/2p2P2/4R1Pq/PPQ2p1B/2P5/8 w - -|c3c5 f8g8 c5d5 g8h8 d5d8 c6d8 e4e8
2061|d|c8d7|r2q1bkr/pp1bp1p1/2n4p/3p3Q/3P4/3B4/PPP2PPP/RN2R1K1 w - -|h5d5 e7e6 e1e6 d7e8 e6d6 e8f7 d6d8
2061|ed|h4h5|r3k2r/pppn1pp1/3bp1qp/6BP/3P4/5N2/PPP2PP1/R2QK2R b KQkq -|h6g5 h5g6 h8h1 e1e2 h1d1
2061|ifs|d1a1|4k2r/4ppbp/3p2p1/3P4/2P1P3/3Q1PP1/qr2NKP1/R6R b k -|b2e2 d3e2 g7d4 f2f1 a2a1
2061|qh|d6h2|4r1k1/pp3ppp/2p5/3q4/3Pr3/P3B3/1P1Q1PPb/2RR2K1 w - -|g1h2 e4h4 h2g1 d5h5 f2f3 h4h1 g1f2 h5h4 f2e2
2062|M|g7f8|5k2/2p2p1p/1bp3p1/1p2Q1Bn/1P1P4/2q5/5PPP/6K1 w - -|e5h8
2063|Mas|c7g3|r4rk1/5ppp/p7/3N4/3Bp3/2P2bbq/PP1Q3P/R3R1K1 w - -|d5e7 g8h8 d4g7 h8g7 d2g5 g7h8 g5f6
2063|M|b7b6|2kr3r/p3q1p1/Pp2p2n/1Pp1P1p1/4Q3/2p4P/2P2PP1/4RRK1 w - -|e4a8 c8d7 a8c6
2063|af|d4c5|6k1/5pp1/br2q2p/2Q5/4P3/2P2PP1/6KP/1R2R3 b - -|b6b1 e1b1 e6a2 c5f2 a2b1
2063|gc|a2a3|r3k2r/ppp1qppp/2np1n2/8/1bPP2b1/P1N2N2/1PQ1BPPP/R1B1K2R b KQkq -|g4f3 g2f3 c6d4 c2a4 b7b5
2063|h|d6f8|2kq1Q2/1b1n4/p3R2p/2pP2p1/2p2p2/1P1B4/P4PPP/4R1K1 b - -|d7f8 e6e8 c4d3 e8d8 c8d8
2064|Mcr|f8f2|r1b3k1/ppqn4/1b2p1N1/3pP1pQ/1P6/P7/2P2rPP/R4RK1 w - -|h5h8 g8f7 h8h7 f7e8 h7e7
2064|Ms|c6d5|1b6/ppq1r3/4bQB1/2pk3p/2N5/2P3P1/PP3P1P/6K1 w - -|f6f3 d5c4 g6d3
2064|mk|g4e5|r1bqkb1r/pp2p2p/2n2p2/3pn3/3p1B2/5NPP/PPP2P2/RN1QKB1R w KQkq -|f3e5 f6e5 d1h5 e8d7 f4e5
2064|s4|b7b6|5B2/8/1p2k3/p3ppp1/PPP4p/b1K2P1P/6P1/8 w - -|b4a5 a3f8 a5a6
2065|3|d1d3|8/p7/4k3/4p3/4P1p1/PP1RK1P1/6r1/8 b - -|g2g3 e3e2 g3d3 e2d3 e6f6 d3e2 f6g5 e2f2 g5f4
2065|f|g5e5|r3nr1k/1p1n1pp1/p1p1p3/4q3/2PbN3/1P3BP1/PBQ4P/R4K1R w - -|b2d4 e5d4 a1d1 d4e3 d1d3 e3h6 d3d7
2065||e1e2|q1r3k1/4Rp1p/3p2p1/2rP1b2/3Q4/1B3P2/1PP1R1PP/2K5 b - -|a8a1 c1d2 c5c2 b3c2 c8c2 d2e3 a1g1
2066|3|f1e1|7R/8/8/8/6kP/1p6/1r6/4K3 b - -|b2h2 h8b8 b3b2
2066|M|c6d4|r2qkb1r/p2bn2p/1p3p2/1B1p2p1/3n4/2P3B1/PP3PPP/RN1QR1K1 w kq -|d1h5
2066|acs|h8d8|2kr4/ppp3pp/1nn1qp2/8/1b2NB2/7P/PPQ1BPP1/5K1R w - -|e2g4 f6f5 g4f5 e6f5 e4d6 b4d6 c2f5
2066|fP|h2h6|2nq1r1k/1p1P2p1/1Pp3Qr/4N1p1/3P4/B3K3/6P1/8 w - -|e5f7 f8f7 g6f7 c8b6 f7e8 d8e8 d7e8q
2066|g|b3e6|r1q1r1k1/pp2bppp/2p1B3/4Q1B1/6n1/2N5/PPP2PPP/2KRR3 b - -|g4e5 e6c8 e7g5 c1b1 a8c8
2066|vq|h1g1|r4rk1/1Q4b1/p2p1pp1/1P6/4P3/1N1B2q1/1PP2nP1/R4RK1 b - -|f2g4 f1f3 g3h2 g1f1 h2h1 f1e2 h1g2
2067|MasL|c3c2|r5r1/p2k1p2/5B2/8/4p2p/P3P2P/2Rn1PN1/6KR b - -|g8g2 g1g2 a8g8 f6g5 g8g5 g2h2 d2f3
2067|dc|d7f6|r1q4r/4pkb1/p1p2npp/1p3P2/P1pnQ1B1/4B3/1P4PP/R4RK1 w - -|f5g6 f7g8 f1f6
2067|f7|f2f4|8/8/8/2Q2pp1/5r2/6KP/r3k1P1/8 w - -|c5b5 e2e3 b5b3 e3d4 b3a2
2067|f|d4d2|8/5pk1/p4r2/2q3p1/P3Qn1p/7P/1P1R1PPK/5B2 b - -|c5c1 d2c2 c1f1
2067|m|f4f3|6k1/3b1pb1/1p1p4/8/1PPN3p/5rn1/6P1/R4BK1 w - -|a1a8 g8h7 d4f3
2067|s|f6f5|6k1/p1p2pp1/b1p4p/3p1q2/5rN1/1PP2R1P/P5P1/4Q2K w - -|g4h6 g7h6 e1g3 f5g5 g3f4 g5f4 f3f4
2068|c|d7c6|rkr5/1bN5/1QqP2n1/5p2/3Rp1pp/2P5/PP3PP1/2K4R w - -|c7a8 c6b6 a8b6
2068|fD|b7b6|2nq2k1/4rpp1/rp1pbn1p/N3p3/1P2P3/2PPP2P/2QN2P1/R1R3K1 w - -|a5c6 a6a1 c6d8 a1a2 c2d1
2068|p3|h1h2|8/5pk1/6p1/7p/3RP3/5P2/5KPr/8 w - -|f2g1 h2h4 g2g3 h4h3 g1g2 h3h1 g2h1
2068|q3|f7f6|4k3/1p2P1p1/p4p1p/5P2/6K1/2P3P1/r6P/4R3 w - -|g4h5 a2h2 h5g6 h2f2 g3g4 f2f4 g6g7 f4g4 g7f6
2068|qD7|g7g6|k2r4/pp6/2p3Q1/6P1/P3P1P1/1P3r2/8/1K6 b - -|f3f2 b1c1 d8h8
2068|s|c8c1|5rk1/pp3p1p/6p1/7R/3B4/4QP2/PP3PKP/q1r5 w - -|e3h6 c1g1 g2h3 a1f1 h3h4 g6h5 h6f6 f1f2 d4f2
2068|v4|b7e4|8/8/p3p3/1p2Pkp1/2pPb2p/P1P1K3/1P2B2P/8 w - -|e2g4 f5g4 e3e4 g4h3 d4d5
2068|vafrs|c5d4|r6r/3nnk1p/pq6/8/3pQB1P/1p2P3/1P3PR1/2KR4 w - -|g2g7 f7g7 e4e7 g7g8 d1g1
2069|1|d1e2|8/5p1p/1p2p3/p5PP/2P2P2/1PK5/4k3/8 w - -|c3d4 e2d2 d4e5 d2c3 e5f6 c3b3 f6f7
2069|1|f3g4|8/8/p2k4/1p1P1p2/1P1K1pP1/P7/6P1/8 b - -|f5g4 d4e4 f4f3 g2f3 g4f3 e4f3 d6d5 f3e3 d5c4 e3d2 c4b3
2069|D|e2e6|rn2r3/pp1qk1pp/2pbQn2/3p2N1/3P4/8/PPP2PPP/RNB1R1K1 b - -|e7f8 g5h7 f6h7 e6e8 d7e8 e1e8 f8e8
2069|maf|f3h4|3q1rk1/p1p2ppp/3bp3/7r/2PPQ2N/1P6/P2B1PPP/R4RK1 b - -|d6h2 g1h2 h5h4 e4h4 d8h4
2070|Mc|g7h6|8/1q3r1p/p2R1p1k/5Qp1/3P1P2/4P3/1p3P2/6K1 w - -|f5g5
2070|MsR|d6f5|8/1pr2p1k/p3pQ1p/3pPn1P/1P1qN3/P6K/5P2/6R1 w - -|f6f5 e6f5 e4f6 h7h8 g1g8
2070|acs|d5d6|3r2k1/pb3ppp/1p1P1n2/5q2/1PBQ4/P4P2/1B3KPP/3R4 b - -|d8d6 d4d6 f6e4 f2e1 e4d6
2070|afPs|d2b2|5qk1/1p5p/p2p2pb/3N4/2P5/1P1p1rP1/PQ3PKP/4R3 b - -|d3d2 e1f1 f3f2 f1f2 f8f2 g2f2 d2d1n f2f3 d1b2
2070|e|e2f4|r7/pp3Qpk/3qn1Np/3p4/2pPnN2/7P/PPP2PP1/4R1K1 b - -|e6f4 g6f4 a8f8 f7d5 f8f4
2070|h|c2b3|4k3/1b3p2/p3PP1p/8/8/1B6/r3R1PP/6K1 b - -|a2e2 b3a4 e8f8 e6e7 e2e7 f6e7 f8e7
2070|p|a5a2|r4rk1/1b2ppbp/p2p1np1/1p1N2B1/4PP2/1N3Q1P/qPP3P1/2KRR3 w - -|d5c3 a2b3 c2b3
2070|x|d1e2|1qk2r2/1p1rRpp1/p1b5/B6p/3P2nP/5N2/PPP1QPP1/R5K1 b - -|c6f3 e7e8 d7d8 e8d8 f8d8 e2c4 f3c6
2071|7|g7g8|6k1/5p1p/5Qp1/p3P3/8/Pr5P/2r3PK/8 w - -|e5e6 b3b7 f6d8 g8g7 e6e7
2071|Mas|g1g2|r3k2r/p2p1p2/1p2p3/2b3p1/4q1p1/P4PP1/1P1BB1K1/2RQ1R2 b kq -|h8h2 g2h2 e4h7 h2g2 h7h3
2071|Mr7|a6b7|8/1k5p/1P1R2p1/8/8/5qPP/R4P1K/4r3 w - -|a2a7 b7c8 a7c7 c8b8 d6d8
2071|M|e2d2|rb1k4/1p4R1/p1p5/3p1Q2/1P1P1p2/2P1rPN1/1P1K1Pq1/R7 b - -|g2f2 g3e2 e3e2 d2c1 e2e1
2071|v|d3f5|2kb2rr/npp5/4P3/pP2PQ2/P2P1q2/4NN1p/5KP1/RR6 b - -|g8g2 e3g2 f4f5
2072|3|f5e5|8/8/6p1/1Rppk1P1/5r2/2PPK3/8/8 w - -|b5c5 f4g4 c3c4
2072|M2s|e6d6|3r1rk1/1p4pp/p2q1p1n/3Np3/2BnP3/8/PPPQ2P1/2KR3R w - -|d5e7 g8h8 e7g6 h7g6 h1h6 g7h6 d2h6
2072|Macs|g7g6|1r3rk1/p4p2/1p4pp/8/4p3/1Q4R1/PP3q1P/6RK w - -|g3g6 g8h7 g6h6 h7h6 b3h3 f2h4 h3h4
2072|Mkds|a6b7|5rk1/pb1N1p1p/6p1/5p2/3Q4/6P1/P2R3K/5q2 w - -|d7f6 g8h8 f6h5 f7f6 d4f6 f8f6 d2d8 f6f8 d8f8
2072|p|f6e4|2rq2k1/p4pp1/1pp4p/3b4/4n1P1/3Q1PBr/P5KP/2RR4 w - -|f3e4 h3g3 h2g3 d5e4 d3e4
2072|q|b7b6|2rq1rk1/5pp1/1p4p1/p1bN2N1/3pPB2/3Q2P1/6KP/R7 w - -|g3g4 c5e7 d5e7 d8e7 d3h3 e7g5 f4g5
2073|3|f4f5|3r1k2/R5p1/6Pp/p4P1P/3pK3/8/PP6/8 b - -|d4d3 f5f6 g7f6 e4f5 d3d2
2073|M|h4h3|r5r1/5R2/2p4p/1p1bB1p1/p2Pq1P1/P3P2k/1P3Q2/5RK1 w - -|f2g3
2073|P|f6f7|8/5P2/2p1Q3/knPp4/3P3p/4P2P/1p1n2PK/8 b - -|d2f1 h2g1 b2b1q
2073|h|h6g7|r2q3k/1pp1b1B1/p1n5/3p4/P1BP4/7P/1P1Q1P1K/3R4 b - -|h8g7 d1g1 g7f7 d2f4 e7f6
2074|2i|b7b5|8/p1kr3p/8/1pB1p3/2Q1P3/1P1n2P1/q6P/3R2K1 w - -|c5d6 c7b6 c4d3
2074|4|g5h6|8/5p1p/4pBpK/p1kp4/P1p5/4PP2/5P1P/8 b - -|c5b4 h6g7 c4c3 f6c3 b4c3
2074|MdrW|h8e8|3rr3/p1p2pp1/3q1k1p/1R6/4Q3/2Pn4/P4PPP/3R2K1 w - -|b5f5 f6g6 f5e5 f7f5 e4f5
2074|M|f2f7|r6k/5Q2/1qp4p/p2n4/3b3P/P2B4/2P3P1/2K2R1R b - -|d4e3 c1d1 d5c3 d1e1 b6b1
2074|acfs|h5f3|r4b1r/ppp2kp1/2n2q2/3p4/7p/3PBb1N/PPP4P/R2QKN1R w KQ -|d1f3 f6f3 h3g5 f7g8 g5f3
2074|er|g2f1|3r3k/pp4pp/2bP3r/4Bp2/5P2/PB2b1P1/7P/1R1R1K2 b - -|h6h2 b3d5 c6d5 d1d5 h2h1 f1e2 h1b1
2074|f|b6b7|6k1/1P2b2p/4N1p1/R2pr3/2b5/2P3P1/1B5P/6K1 b - -|e5e1 g1g2 e1e2 g2f3 e2b2 a5a8 g8f7 e6d8 e7d8 b7b8q b2b8
2074|qs1|f5g5|8/5p2/1p6/p2kP1Kp/P6P/6P1/8/8 b - -|b6b5 a4b5 a5a4 g5f6 a4a3 b5b6 d5c6 f6f7 a3a2
2074||c2h7|5b1N/p1pkq1pQ/b3p3/3p4/3P4/1RB1P3/P4KPP/8 b - -|e7f6 f2e1 f6f1 e1d2 f1e2 d2c1 a6d3 h7d3 e2d3
2075|M|c1b2|r7/2p1b2k/5p1p/2pPpP1P/5pQ1/4q3/PKR5/6R1 b - -|a8b8 b2a1 e3d4 c2b2 d4b2
2075|fPr|d8d7|2k5/p2r1Q2/Ppq3P1/5p2/2r1p3/4P3/5PP1/5RK1 w - -|g6g7 d7f7 g7g8q c8c7 g8f7
2075|gD|f3d4|r4rk1/pp3pbp/1n4p1/1q3bB1/2pN4/2P4P/PPB2PP1/1R1Q1RK1 b - -|g7d4 d1d4 f5c2 g5h6 f7f6
2075|s|e1e6|3r1rk1/5q1p/p3R1nP/1p4R1/3B2Q1/P5P1/1PP3K1/8 b - -|f7f1 g2h2 f8f2 d4f2 f1f2 h2h3 f2f1
2075||h1d1|r4r1k/2Q3p1/b7/1p1RN2p/p3P3/5P2/PPP3qP/1K1R4 b - -|a8c8 d5d2 g2d2 e5g6 h8g8 d1d2 c8c7 g6f8 g8f8
2076|Ds|c7d7|8/3R4/p2k2p1/2N2p2/8/1p4KP/3r4/8 b - -|d6c5 d7d2 a6a5
2076|x|c6b4|2r1k3/6p1/4p2p/1K1nP3/1NR2P1P/8/2P5/8 b - -|d5c3 c4c3 c8c3
2076|z1|g7g6|8/8/1p3kpp/2p1p2P/2P1P1K1/2P5/6P1/8 w - -|h5g6 f6g6 g4h4 h6h5 g2g4 h5g4 h4g4
2077|4|d5b7|4B3/1b6/p7/1pP1k2p/1P1p2p1/P4pP1/3K3P/8 w - -|c5c6 b7a8 c6c7 a8b7 e8d7 f3f2 d2e2 f2f1b e2f1
2077|5|f2f3|8/7p/3k2p1/N2p4/3n4/5P2/6PP/6K1 b - -|d6c7 g1f2 c7b6 f2e3 d4f5 e3d3 b6a5
2077|e|a6a7|5rk1/P1p2ppp/3p4/1Q1P4/4P3/5Pqr/1P4P1/R4RK1 b - -|h3h2 f1f2 g3h4 g1f1 h2h1 f1e2 h1a1
2077|f|e3g4|2k3r1/3q4/pp1r2pb/2p4p/2P1P1NP/BP6/P3KPQ1/1R1R4 b - -|d6d2 d1d2 d7d2 e2f1 d2d3 f1g1 d3b1 g2f1 b1f1
2077|x|e4e5|r2r2k1/1p2bpp1/pq2b2p/4Q3/1P6/P3P2P/1B2BPP1/R2R2K1 b - -|e7f6 b2d4 d8d4 e5d4 f6d4
2077||c6e6|5r1k/1p4p1/4q1Bp/p1p2P2/3p4/1P1P4/1KP5/5R2 w - -|f5e6 f8f1 e6e7 f1e1 g6e4 e1e4 d3e4
2078|acr|e5d4|5rk1/bpp3r1/p1n2qp1/8/3p3R/2P2P2/PP1QBPK1/7R w - -|e2c4 g7f7 h4h8 f6h8 h1h8 g8h8 d2h6 h8g8 h6g6
2078|zqD1|b3b4|8/1k6/8/Pp1p2p1/1K1P1pP1/5P2/8/8 b - -|b7a6 b4c5 a6a5 c5d5 b5b4 d5c4 a5a4 d4d5 b4b3 c4d3 a4a3
2079|M2rs|h1h2|r3k3/ppp2p2/3q1p1p/3PnN2/4P3/P6b/4BP1K/R2Q1R2 b q -|e5f3 h2h3 d6h2 h3g4 f3e5
2079|M5|h6h5|8/4n1N1/8/5p1p/5P1k/7P/6K1/8 w - -|g2h2 e7d5 g7f5
2079|MasH|e3f5|7r/R7/N1pk1p1p/3p1n2/3P4/r5P1/7P/1K2R3 w - -|e1e6 d6e6 a6c5 e6d6 a7d7
2079|e|b2c3|3rk3/1b2p3/5p2/7R/2BP2pP/1Pb5/5PP1/6K1 w - -|c4e6 e8f8 h5h8 f8g7 h8d8
2079|fr|e1c1|8/4Pk1p/6p1/pP1p2P1/P3nP2/3N3P/2r5/2R4K b - -|e4g3 h1g1 g3e2 g1f1 e2c1
2079|icq|c2c8|2Q5/1p5k/1P4p1/4b2p/7P/5bP1/5P2/r1B2K2 b - -|f3c6 f1e2 a1c1
2079|m|c5d4|rn4k1/1b3p1p/p4Qp1/1p6/2qp1K2/2B1P3/1P4PP/5R2 w - -|f6d8 g8g7 c3d4
2079|p|b6b7|r1r3k1/1Q3pp1/4p2p/pB6/P3P3/2q2P2/6PP/R3R1K1 b - -|c3c5 g1h1 a8a7 b7c8 c5c8
2079|z1|d4e3|8/8/4k1p1/4Pp1p/7P/4K1P1/8/8 b - -|e6e5 e3f3 f5f4 g3f4 e5f5 f3g3 f5e4 g3f2 e4f4
2080|2iev|e1h1|6k1/1pp2ppp/3p4/p1B3qB/2P1b1P1/PP2Pn1K/5P2/R2Q3R b - -|g5h4 h3g2 f3e1 g2f1 h4h1 f1e2 e4f3 e2d2 f3d1
2080|P|e1e6|2r5/5k2/r1NRRp2/2PK2pp/8/6PP/p5P1/8 b - -|a2a1q e6f6 a1f6 d6f6 f7f6
2080|q|f4h6|r4rk1/p1p2p1p/3b1p1Q/8/2B3bq/4B3/PPP2PPP/R4RK1 b - -|d6h2 g1h1 g4h5 h6h5 h4h5
2081|D7|f7f4|5rk1/pp6/6p1/8/5r1Q/6K1/P1P3P1/8 w - -|h4f4 f8f4 g3f4 g8f7 f4e5
2081|Mx|g6g5|r4r2/1pq1npp1/p1n1p3/3p2kb/3P1bP1/1PP1B2P/P1QN1P2/R3R1K1 w - -|d2f3 g5h6 g4g5 f4g5 e3g5
2081|kPs|b5a6|2k2r2/2p4p/QpP3p1/p7/3r4/1P6/P4pPP/3n1R1K b - -|c8d8 a6a7 d1e3 a7b8 d8e7 b8c7 e7e6 c7b6 e3f1 b6d4 f1g3 h2g3 f2f1q
2082|Dr6|b4b5|8/2q2p1k/1p3p1p/1Q4p1/3PP3/5P1K/6PP/8 b - -|c7f4 b5f5 f4f5 e4f5 b6b5
2082|MH|c8d8|3k4/1ppr1R2/p2N4/2q1P3/7p/1P5P/P3r1P1/2R4K w - -|f7f8 d8e7 f8e8
2082|MsC|c7e5|2r1k3/4pprp/p6Q/1p2q2p/4B3/P7/1PP2P2/1K1R4 w - -|h6c6 c8c6 e4c6 e8f8 d1d8
2082|M|e4e5|5r2/k1q5/4pn2/pRp1QP2/2Pp1n1p/P2P1N1P/5P2/4R1K1 b - -|c7g7 f3g5 g7g5 g1f1 g5g2
2082|p|g4c8|1nB1r1k1/ppp1Rp1p/5p2/4p3/4P3/P1P5/1P3PPP/4K2R b K -|e8c8 e1g1 g8f8 e7c7 c8c7
2083|d|f6e4|r2qr3/pbp2pk1/1p4p1/6b1/2P1nB2/8/PPQNB3/3R1RK1 w - -|d2e4 b7e4 d1d8 e4c2 d8a8 e8a8 f4g5
2083|i|h8g8|r1b1k1r1/pppp1nq1/3b3p/3B4/3PPp1P/P7/1PP3P1/R1BQ1RK1 w q -|e4e5 d6e7 f1f4
2083|vafs|c8e6|Rn2r1k1/R4p1p/2p1q3/1p3ppN/1B1P4/3P2P1/7P/6K1 w - -|a7e7 e8e7 a8b8 e7e8 b8e8 e6e8 h5f6 g8g7 f6e8
2083|z1|d6c5|8/8/1pp5/p1k2p1p/P1P2P1P/1PK5/8/8 w - -|b3b4 a5b4 c3b3 c5d6 b3b4
2084|D|a4b4|6k1/2q2p2/3N3Q/2P5/1r6/6PP/5P2/4n1K1 w - -|d6e8 e1f3 g1g2 c7e5 e8f6 e5f6 h6f6
2084|M2|g8f7|1rb1r3/5kpp/p1n5/4qNP1/4PQ1P/2p5/P4P2/3RK2R w K -|f5h6 f7e6 f4f7
2084|cf|d8f8|2b2r1k/r2n1Qp1/p1p1RpBp/p1q2P2/4P3/8/2P3PP/2NR3K w - -|e6e8 f8e8 f7e8 c5f8 e8f8 d7f8 d1d8 h8g8 d8c8
2084|fhr|f1d2|8/pkp4p/2p1Q1p1/1P1pP1Pn/2P5/2q1b2P/PR1N4/2B1K3 b - -|c3c1 e1e2 h5f4 e2e3 f4e6
2084|h|d7b5|1k1q4/7p/1p1Np3/1b1pP3/5Q2/4B3/r7/2R1KB1r w - -|d6b5 d8h4 f4h4
2084|k|a1d1|4r1k1/ppp2p1p/6p1/3R4/8/N1P3Pb/PPB1r2P/3R2K1 b - -|e2g2 g1h1 e8e2 c2e4 e2e4
2084|k|e7d5|1r3r1k/1b1n2pp/1q3n2/3Np1B1/p1p1P1PN/P1Pp3P/1P1Q2B1/1K1R3R b - -|f6d5 e4d5 f8f2 g5e3 f2d2
2084|p|d5f6|r2qk2r/1b1nppbp/p4Np1/1pp3B1/4P3/3B1N2/PPP1QPPP/R4RK1 b kq -|e7f6 g5e3 c5c4 d3c4 b5c4
2084|q1|b4a4|8/8/1p6/p2p1p1p/k4P1P/3KP1P1/8/8 w - -|g3g4 h5g4 h4h5 b6b5 h5h6 g4g3 d3e2 b5b4 h6h7
2084|vf|c8b7|1r6/pb4k1/1pQp1qpr/2p2p2/2Pb1P2/3BB2P/P5P1/4RR1K w - -|c6c7 f6f7 e3d4
2085|4|e4e3|8/8/8/8/2p5/2kpK3/8/5B2 b - -|d3d2 f1e2 c3c2 e3d4 c4c3
2085|5|a4a5|8/2k5/1pN2p1p/PP2n3/1K2p1p1/4P1P1/5P2/8 b - -|e5c6 b5c6 b6a5 b4a5 c7c6
2085|Mds|c3e4|r4r1k/pb4pB/1ppqp3/6N1/3PNnn1/8/PP1Q2PP/R3R1K1 b - -|f4e2 e1e2 d6h2
2085|k|d2c2|r1b1kr2/1p1p1p2/2n4Q/4Ppp1/p7/6B1/P1q2PPP/3RR1K1 w q -|e5e6 d7e6 g3d6
2085|rs|h3g4|2bk3r/1p2b3/2p2p1p/p3P3/4BQq1/2P5/P1P1N3/K6R w - -|e5f6 g4f4 f6e7 d8e7 e2f4
2086|D5|h3h4|8/8/1p4K1/8/p6P/4N3/k7/8 b - -|a2b3 e3f5 a4a3 f5d4 b3b2 h4h5 a3a2
2086|kc|d8d7|7k/1R1r3p/3pb3/2p1p2p/4B3/r2P4/P4P1P/1R4K1 w - -|b7d7 e6d7 b1b8 h8g7 b8b7
2087|1|b5b6|1k6/8/PK6/2P5/6pp/8/6P1/8 b - -|h4h3 g2h3 g4g3 c5c6 g3g2 a6a7 b8a8
2087|D3|f4g4|8/1pp5/3p2pp/6k1/PP2P1r1/2P1K3/6R1/8 w - -|g2g4 g5g4 a4a5
2087|Mvas|c5d5|5rk1/pp4p1/2nq2rp/3R4/3Pp3/1Q2P1PP/PP2BP1K/5R2 b - -|f8f2 h2h1 f2h2 h1h2 d6g3 h2h1 g3h3
2087|M|a1f6|8/4Q2R/1p3qp1/2p2pkp/8/1P4P1/P4PKP/3q4 w - -|f2f4 g5g4 h2h3
2087|gc|d4c3|5rk1/3q1p2/2p2Qpp/3pp2P/1r6/2bP4/1BP2P1P/2KR2R1 w - -|b2c3 b4f4 f6e5
2087||d3c4|1r4k1/8/7p/Q4ppP/2P5/1q6/bPP2PP1/2KRR3 b - -|b3b2 c1d2 b2d4 d2e2 a2c4 d1d3 c4d3 c2d3 b8b2
2087||e1e3|3rr2k/1p3pp1/pqp1bb1p/4N3/3PBn2/P1B1R2P/1PQ2PP1/3R2K1 b - -|e6b3 c3a5 b3c2 a5b6 c2d1 e5f7 h8g8 f7d8 f6d8
2088|Md|c6b6|6k1/7p/1R5r/3PN2b/1P2Pp2/8/1P1Q1RPK/r7 b - -|h5g6
2088|MrU|f8f7|3rk3/p2n1rR1/2pQp2p/1p2P2q/8/2P5/P4PPP/6K1 w - -|g7g8 d7f8 g8f8 f7f8 d6e6
2088|Mr|e1h1|3r3k/3P2pB/4b3/p2N4/1pP1np2/1P3Pq1/P1Q1K1P1/3R3R b - -|g3f2 e2d3 e4c5
2088|P3|g4f3|8/8/2p5/P2p2p1/3P4/2P2krp/1P2R2K/8 w - -|a5a6 g3g4 a6a7 f3e2 a7a8q
2088|er|e2c4|8/1pk1N3/8/p1P3p1/2B5/4RP1K/rr6/8 b - -|b2h2 h3g4 h2h4 g4g5 h4c4
2088|q|g4g5|3r1k2/p4p1p/1pQbp3/1Pp3r1/2P5/P4BP1/3q1P2/4RRK1 w - -|e1d1 d2f4 f3g2 f4c4 d1d6 d8d6 c6d6
2088||c4f7|r4r2/1ppbqBpk/p2b3p/4p2Q/4P3/P1PP3P/1P4P1/R1B2R1K b - -|d7e8 h5g6 h7h8 c1h6 f8f7 f1f7 e7f7 g6f7 e8f7
2089|2|f6f5|2k3r1/1p3R2/p1p5/2Np1p1p/1r4b1/6B1/5P1K/8 w - -|f7c7 c8b8 c7b7 b8a8 b7b4
2089|dP|c6c4|3R4/2p1n1pk/7p/4pP2/p1r1B1NP/P3b1PK/1q6/5R2 w - -|f5f6 c4e4 f6e7 e4g4 e7e8q g4g3 h3g3 e3f4 f1f4
2089|zq1|e7f7|8/5k2/4p1pp/4K3/6PP/8/6P1/8 w - -|g4g5 h6g5 h4g5 f7e7 g2g3 e7d7 e5f6 e6e5 f6e5
2090|5|a4b3|8/8/2k5/2p5/2P1pp1p/1K6/6PP/2N5 b - -|h4h3 g2h3 f4f3 b3c2 f3f2
2090|M3|h4h5|8/p3p3/2r5/7P/3k4/5r2/3K1P2/5R1R b - -|f3d3 d2e2 c6e6
2090|MsH|c6b6|3R4/1p3ppk/pq2p1bp/4P3/6NQ/7P/P5PK/2r5 w - -|h4h6 g7h6 g4f6 h7g7 d8g8
2090|acs|d1d3|5rk1/6pp/p2bp1p1/3p4/4q1N1/1R1Q3P/P1P1N1P1/7K b - -|f8f1 e2g1 f1g1 h1g1 e4e1 d3f1 d6c5 b3e3 c5e3 g4e3 e1e3
2090|afs|d5d4|r1b2rk1/p1q2pbp/1pn2npB/2p2p2/3p3Q/P1NP1N2/1PP1B1PP/3R1RK1 w - -|h6g7 g8g7 h4f6 g7f6 c3d5 f6g7 d5c7
2090|af|e3d4|r1b1k2r/pppp1ppp/8/8/P1BKP1nq/2P2Q2/1P4PP/RNB4R b kq -|c7c5 d4c5 h4e7 c5d4 e7d6 c4d5 d6b6 d4d3 g4e5 d3c2 e5f3
2090|f7|c5d5|8/3kpp2/3p4/3r1p2/5K2/8/1Q6/8 w - -|b2b7 d7e6 b7b3 e6f6 b3d5
2090|fq|c1f1|1r6/5pkp/5np1/6q1/3pP3/Q2P3P/4B1P1/5RK1 b - -|g5e3 g1h2 e3e2 f1f6 b8b2 a3b2 e2b2
2090|r1|b3b4|8/8/pp5p/4pk1P/1PP2p2/P4K2/6P1/8 b - -|e5e4 f3f2 f5e5 g2g4 f4g3 f2g3 e5d4 c4c5 b6c5 b4c5 d4c5
2091|D5|f4f5|8/7P/5pn1/p4k2/2PK4/8/P7/8 w - -|d4d5 f5g5 c4c5
2091|h|h6e3|6rk/p1pn3p/2p2q2/N1Pp4/PP1Pp3/Q2bb3/3K3P/R1BN4 w - -|d1e3 g8g2 d2c3
2091|m|f6e4|1r5q/pbp1k3/1p5r/4p3/4n3/3P2Pp/PP2QR1P/5RK1 w - -|f2f7 e7e8 d3e4
2092|M2|a7b5|1k1r4/1pp3p1/1q2p3/1N3p2/Q7/3PnPP1/PPP2K2/R6R b - -|e3g4 f2e1 b6e3 e1d1 g4f2
2092|M2|b2f6|5rk1/pp1R2pp/2q1pBn1/8/2p1nP2/PN4PB/2P4P/4QR1K b - -|e4f2 h1g1 f2h3
2092|M|e4c6|1k6/p3R1pp/1pQ5/8/2B3b1/2NP4/PPP4q/R1K5 b - -|h2f4 c1b1 f4f1 e7e1 f1e1 c3d1 e1d1
2092|fD7|d4b4|8/kp2R2R/p7/3p4/1q6/4pKP1/7P/8 w - -|e7b7 b4b7 h7b7 a7b7 h2h4
2092|q4|h7e4|8/8/7P/1p6/kP2b3/4Kp2/3B4/8 w - -|d2e1 e4h7 e3f3
2092|qD5|b1c2|2k5/pp6/2p5/5p1p/2P2Np1/P2P4/1PK5/8 b - -|h5h4 f4g6 h4h3 g6e7 c8d7 e7f5 d7e6 f5g3 e6e5
2092|q|e7d7|8/1p1q1pk1/pb2p1p1/4P3/1B1pP2p/P4Q1P/1Pr3P1/5R1K w - -|f3f6 g7g8 b4e7 d7e7 f6e7
2092|v|d7e5|2rq1rk1/1p3p2/pn1p1bp1/3Pn2p/2P5/1P2B1PP/P3N1B1/R2Q1RK1 w - -|f1f6 d8f6 e3b6
2092||c3e5|8/8/1p1p1k2/pP1Pb3/P1P2K1p/5N2/8/8 w - -|f3e5 d6e5 f4g4 e5e4 g4h4 e4e3 h4g3 e3e2 g3f2 e2e1q f2e1
2093|Mr|f2f3|2r5/p6R/bkr5/3Q4/3PpP2/4PP2/PP6/4K3 b - -|c6c1 e1f2 c8c2 f2g3 c1g1 g3h3 a6f1 h3h4 c2h2
2093|q|g6f6|8/6p1/2N2k2/3P2p1/1P6/r6P/6PK/8 w - -|b4b5 a3b3 d5d6 b3d3 b5b6
2093|vs|g8h8|r6k/4N1p1/4pp1p/7R/p2P1Q2/6PP/2q2PK1/3n4 w - -|h5h6 g7h6 f4f6 h8h7 f6f7
2093|xm|a8a7|8/rq1k3p/1p1b2p1/5p2/8/1Q5P/2P2PP1/R5K1 w - -|b3f7 d7c6 a1a7 b7a7 f7a7
2093|x|d7g4|r7/1p2qp1k/p1p2Rrp/3pP2R/5Pb1/7Q/PPP4P/6K1 w - -|h5h6 g6h6 f6h6 h7g7 h6h7
2094|Mq|a5a4|r6r/p5pp/1p6/1P6/k1N5/8/P2P1PPP/1R4K1 w - -|a2a3 a7a5 b5a6 b6b5 b1b4
2094|qD5|a6a5|8/1k6/6p1/p7/4N1P1/4K2P/1n6/8 w - -|h3h4 b7c6 h4h5 g6h5 g4h5 c6d5 h5h6 b2c4 e3f4
2200|qD1|h7h6|8/6p1/4K2p/1Pk5/7P/8/8/8 w - -|h4h5 c5b5 e6f7 b5c6 f7g7 c6d6 g7h6 d6e7 h6g7
2201|df4|g6h5|8/5p2/1p5P/1p3b1k/1Pp5/P4KP1/3B4/8 w - -|g3g4 f5g4 f3f4 h5h6 f4g4
2201|v|b6a6|4N3/pp3p2/k1p1b3/6p1/1R6/1P6/PKP5/7r w - -|e8c7 a6a5 b4b7
2202|5|h1g3|8/pk4p1/4K3/2P5/P2P4/6n1/8/8 w - -|e6d7 b7a6 c5c6
2202|Mc|a3b4|4r1k1/Q4ppp/bp6/3p4/1PqP4/4B1N1/1P3PPP/2R1K2R b K -|c4c1
2202|e3|g5h5|6r1/8/8/4kP1K/6PR/8/8/8 b - -|e5f6 g4g5 f6f5 h5h6 g8h8 h6g7 h8h4
2203|MfC|g6f7|2r1r3/1p3kpp/p4p2/7P/PB1QpqP1/1P3b2/5P2/4R1K1 w - -|d4d5 e8e6 d5d7 e6e7 d7e7 f7g8 e7e6 g8h8 e6c8
2203|qs1|g5g6|8/8/6K1/p1p2p1p/4k2P/PP2P1P1/8/8 b - -|a5a4 b3a4 c5c4 a4a5 e4d5 a5a6 d5c6 g6f5 c4c3
2204|D|c8c5|4Q3/6p1/7p/p1R3k1/Pn1P4/4pq2/1P6/4K3 b - -|g5h4 e8h5 f3h5 c5h5 h4h5
2204|c|d3b3|2r1r2k/p5pp/1q3p2/8/3p4/1Q3P2/PP4PP/R3R2K b - -|e8e1 a1e1 b6b3 a2b3 d4d3 e1d1 d3d2 h1g1 c8c1 g1f1 c1d1
2204|mas|b2a3|5rk1/2q2rpp/1n2p1p1/p7/3Pp1Pb/B1P1P2P/P1R2P2/3QNRK1 b - -|h4f2 f1f2 c7g3 e1g2 f7f2
2205|M2Ps|b3d5|2kn3r/1p2q3/p7/P2Q1R2/3P4/2P2NpP/4r1P1/R5K1 b - -|e7e3 g1h1 h8h3 g2h3 g3g2 h1h2 g2g1q
2205|af|f2e1|2kr4/p1p2p1p/2p5/2P5/4q3/3rP3/PPQ4R/2K1BR2 b - -|d3d1 c2d1 d8d1 c1d1 e4d3 h2d2 d3f1
2206|6|e3f4|8/p2q4/1p4k1/8/1P2pK1p/P6P/2Q2P2/8 b - -|d7f5 f4e3 f5h3
2206|D1|c4d4|8/p2k4/2p5/2P5/P2K4/8/8/8 b - -|d7e6 a4a5 e6f5
2206|M|f7g6|r1bq3r/ppp1b1pn/2n3kp/4p3/3pP3/2PP4/PP2BP1P/RNBQK2R w KQ -|e2h5 g6f6 d1f3 f6e6 f3f7 e6d7 h5g4 d7d6 f7d5
2206|acs|f8e8|1rr1k3/p3ppbN/1q1p1np1/7p/6nQ/2NPR3/PP2PP1P/R1B1K3 w Q -|e3e7 e8e7 c3d5 e7e8 d5b6
2206|gvadP|c3c4|5r1k/pp2p1b1/2p2rP1/3p2p1/2PP2p1/3QP2q/PP1N1P1B/4RRK1 b - -|f6f2 f1f2 f8f2 g1f2 h3h2 f2f1 g4g3 d3f5 g3g2 f1e2 g2g1q
2206|q1|g7g5|5k2/5P2/8/6p1/3p4/P2K4/8/8 w - -|a3a4 f8f7 a4a5 g5g4 d3d4 g4g3 d4e3 f7e6 a5a6 g3g2 e3f2 g2g1r f2g1 e6d5 a6a7
2207|vs|e3g5|r1b4R/pp6/4pQ1n/6qk/4P3/1p6/PPP3PP/3K4 w - -|h8h6 g5h6 g2g4 h5g4 f6h6
2208|Ms|b2a1|r1b1kb1r/1p2ppp1/p1P4p/4N3/4p3/4B2P/P1PQ1PP1/qN2K2R w Kkq -|d2d7 c8d7 c6d7 e8d8 e3b6
2208|ga|d3b2|r4rk1/7p/p3pppQ/1p2q3/2p5/4B2P/1n3PP1/1R1R2K1 w - -|d1d7 f8f7 d7f7 g8f7 h6h7
2209|df|f8c5|6k1/1b4pp/p7/2qN1n2/3p2P1/8/5P1P/4Q1K1 w - -|e1e6 g8f8 e6f5 f8e8 d5f6 g7f6 f5c5
2209||f4e4|2kr4/ppp2p2/3qpnp1/3pP3/P3r3/2P5/1P1NQ1P1/R2R2K1 w - -|e2e4 f6e4 e5d6
2209||h5f3|1r6/7k/P3p3/4Pp2/5P2/3p1BPP/5P2/5K2 b - -|b8b1 f1g2 b1a1 a6a7 a1a7 f3d1 a7a1
2210|M2|d3e3|1b2r1k1/1R3ppp/p7/4n3/1P3rP1/P3K3/B1Q5/7R b - -|e5c4 e3d3 e8e3
2210|Mqr|g7g6|3r1r2/pp3p1R/3pb1k1/6P1/4pP2/1P2P3/P1P3P1/2K4R w - -|g2g4 e6g4 h1h6 g6f5 h6f6
2210|M|g6f7|2r5/5Pk1/3QP3/3P4/1R4PK/N6p/1P4qP/8 b - -|g2f2 d6g3 c8h8 h4g5 f2f6
2210|idf|c2c4|r5k1/ppp3pp/2q1p1n1/2bnPr2/2P1N3/5NP1/PP2Q1KP/R1B2R2 b - -|d5e3 c1e3 c6e4
2210|zD1|f2f3|8/8/8/5k2/4p3/5PK1/8/8 b - -|e4e3 g3g2 f5f4 g2g1 f4g3 g1f1 g3f3 f1e1 e3e2 e1d2 f3f2
2211|as|b8e8|4r3/3qbpk1/4b2p/3pP1pP/1PrP2P1/2PQ4/3B1R2/5R1K w - -|f2f7 e6f7 f1f7 g7f7 d3g6 f7f8 e5e6 d7e6 g6e6
2211|h|d1d6|5rk1/1p3p2/3RBQp1/2q1n2p/4P2P/p4P2/P1P3P1/1K5R b - -|c5d6 e6f7 e5f7 f6d6 f7d6
2211|kPqs|e1b1|8/8/R7/4rk2/1P6/P3n3/5p1P/1R5K b - -|e3d1 b1d1 e5e1 d1e1 f2e1q
2211|z1|e3e2|8/8/8/4k2p/4p2P/6P1/4K3/8 b - -|e5d4 g3g4 h5g4 h4h5 d4e5 h5h6 e5f6 h6h7 f6g7 h7h8q g7h8 e2e3 g4g3
2212|Ms|g1f1|2kr4/Bpp4p/3b2q1/4p3/1PP4P/P3Qp2/5P2/R2R1K2 b - -|g6g2 f1e1 d6b4 a3b4 g2g1
2213|v|c7c6|5rk1/6p1/2p2p1p/3p4/2bB4/5PQP/4q1P1/R5K1 w - -|a1a7 f8f7 g3b8 g8h7 a7f7
2213||c3d4|1r2rk2/5pp1/p1b1p3/2Pn2q1/3Q4/P3PP2/1BB2RPP/R5K1 b - -|e6e5 d4d1 b8b2
2214|ecs|g5f4|3r4/1p4pk/p2P4/PbB5/1P3Q2/8/3R1KPP/q7 b - -|d8f8 f4f8 a1f1 f2g3 f1f8
2215|f|d8f6|r3r1k1/p1p2ppp/b1pb1q2/3n4/3P4/2N3N1/PP1B1PPP/R2QR1K1 w - -|e1e8 a8e8 c3d5 c6d5 d1a4 e8d8 a4a6
2215||e7c5|8/1p3k2/p1p2p2/P1qP2pp/1P1P4/6PP/6PK/8 w - -|d4c5 c6d5 b4b5 a6b5 c5c6 b7c6 a5a6
2216|Ms|b5c4|6k1/2p2rp1/4ppR1/r7/p1p5/P2Q4/1P3q2/K5R1 w - -|d3d8 g8h7 g6h6 g7h6 d8g8
2216|M|e5e6|8/3b4/p2Pk3/q1p3R1/P1n5/3Q4/1r6/5K2 w - -|d3g6
2216|M|g7h7|7Q/7r/1p5k/2p2p2/3p4/P4Npq/2P2P2/6K1 w - -|h8f6 h6h5 f6g5
2216|Pr1|g6h6|8/8/4p2k/2p1K3/6PP/8/8/8 w - -|e5f6 c5c4 g4g5 h6h5 g5g6 c4c3 g6g7 c3c2 g7g8q c2c1q g8g5 c1g5 h4g5
2216|afrs|e7f6|6r1/6P1/1p2Pk2/p1pr1N1p/P4K1P/2P1R3/8/8 w - -|f5h6 g8g7 e6e7 g7e7 h6g8 f6f7 g8e7
2216|c|c7d5|r3qr2/pb1p1p1k/1p3Qpp/2pnPp1P/3P1N2/2P5/PP3P1R/RN2K3 w Q -|h5g6 f7g6 f6g5 h6h5 f4h5 g6h5 h2h5 e8h5 g5h5
2216|p4|e4a8|b1k5/2P3p1/PP6/1K2p1P1/8/8/8/8 w - -|b5c5 c8d7 b6b7 a8b7 a6b7 d7c7 c5d5 c7b7 d5e5
2216|qD3|f5e4|8/7R/8/1rk4p/4p3/2K5/7P/8 w - -|h7h5 c5c6 h5b5 c6b5 h2h4 b5c5 h4h5
2217|3|b8b1|8/8/8/r7/p6K/2k3P1/8/1R6 b - -|a4a3 g3g4 a3a2 b1a1 c3b2 a1a2 a5a2
2217|ers|d1e3|5r2/pk6/1p6/2bb4/8/4N2P/P3RBr1/2Q2K2 b - -|g2h2 e3d5 h2h1 f1g2 h1c1
2217|f|f8f6|r5k1/p1p3pp/2pp1rq1/5b2/3Q4/2N5/PPP2PPP/R3R1K1 w - -|c3d5 f6f7 d5e7 f7e7 e1e7
2217||c8c6|8/8/2r1nkp1/1pP3p1/1p4BP/P3R3/8/1K6 w - -|e3e6 c6e6 h4g5 f6e7 g4e6 e7e6 a3b4
2218|zD1|f5e5|8/8/8/4k1p1/2K2p1p/5P1P/6P1/8 w - -|c4c5 e5e6 c5c6
2219|c|c6e5|r1b2rk1/ppp2ppp/3p1q2/4n2Q/4R3/3B4/PPP2PPP/R1B3K1 w - -|e4e5 g7g6 e5g5
2219||f1f2|4b1k1/pp2p1r1/3pPp1Q/2p5/2P1P2N/3P2P1/q4R1P/6K1 b - -|a2b1 f2f1 b1d3 h4f5 g7h7 f5e7 h7e7 h6f6 d3d4 f6d4 c5d4
2220|5|e3f4|5n2/p2k2pp/4pp2/3pP3/3N1KPP/8/PP6/2N5 b - -|f6e5 f4e3 e5d4
2220|f|e1d1|k2r3r/p4ppp/Q3pn2/8/1N1Pp1PP/2N3q1/PPP5/R1BK3R b - -|d8d4 c1d2 g3f3 a6e2 f3h1
2220|kc|b5b4|2r2r2/4ppkp/p4np1/q1n1Q3/1p4b1/P1N2N2/1PP1BPPP/1K1R3R w - -|a3b4 a5b4 d1d4 b4b7 d4g4 c5d7 e5d4
2221|D5|d1c3|8/8/8/8/4p2p/1pN4P/4K1P1/2k5 b - -|b3b2 e2e3 c1c2 c3b5 c2b3
2221|Mmas|b3c4|r5k1/2q1ppBp/3p2p1/3P1b1P/1pP5/5P2/PP1Q2P1/K2R3R b - -|a8a2 a1a2 c7c4 b2b3 c4a6 a2b2 a6a3
2222|Ms|d8d2|r3r1k1/1b3pp1/p4b1p/1pn1NQ2/8/2P5/P1Bq1PPP/R3R1K1 w - -|f5h7 g8f8 e5d7 d2d7 h7h8
2222|Pr3|f8f6|8/6kP/5rP1/5P2/5K2/8/8/8 w - -|f4g5 f6a6 f5f6 g7h8 f6f7 a6g6 g5f5 h8h7 f7f8q
2222|ir|g8f8|4rk2/1p4R1/8/p2p3P/2b1q3/2P1p1Q1/6P1/4K3 w - -|g7g8 f8e7 g3c7 e7f6 c7g7 f6e6 g8e8
2223|Ms|a6a7|5Q2/r4ppk/2r1p2p/2P1P3/q2PN3/6P1/5P1P/5BK1 w - -|e4f6 g7f6 e5f6 h7g6 f8g7 g6f5 f1d3
2223|M|f8f6|7k/1b4p1/p3prB1/1n1p4/q2P4/4Q3/1P3PKP/8 w - -|e3h3 h8g8 h3h7 g8f8 h7h8 f8e7 h8e8 e7d6 e8d8 d6c6 g6e8
2223||b7e4|rn1qk1nr/p1pp2pp/1p2p3/8/3Pb3/P1PB4/2P3PP/R1BQK1NR w KQkq -|d1h5 g7g6 h5e5
2224|D5|c6e5|8/8/4k3/3pnNp1/3P2P1/2K5/8/8 w - -|d4e5 e6e5 c3d3 d5d4 f5h6
2224|M4|g3f3|8/3b4/7p/2P1k1p1/5p2/5K1P/4BPP1/8 b - -|g5g4 h3g4 d7c6
2224|qr|e3b3|1r3k2/6p1/3P3p/p1P2P1P/8/1R3BK1/5P2/8 b - -|b8b3 g3f4 b3f3 f4f3 a5a4 f3e4 a4a3 c5c6 f8e8 f5f6 g7f6 c6c7 e8d7 e4f5 a3a2
2224|xs|c2d2|1k4r1/p4p2/1p1b3p/3P4/8/2QnqPP1/PP1R3P/5R1K b - -|d6b4 d2d3 e3e2 f1e1 e2e1 c3e1 b4e1
2225|Mcs|a4c6|1b2r1k1/1P3pp1/2Q4p/3pn2q/6b1/2NBR3/1PPB1PP1/6K1 b - -|e5f3 g2f3 h5h2 g1f1 h2h1 f1e2 g4f3
2225|p|h2g3|1kr5/1p1q1p2/pQ1p1b1p/B1pP4/1PP3pN/3P2P1/P7/4RK2 b - -|f6d8 b6d8 c8d8 a5d8 d7d8
2225|q|f4f5|8/8/B7/2k2P2/n1P3PP/8/pbN1K3/8 b - -|a4c3 e2f3 c3b1 f5f6 b2f6
2226|1|g2g3|8/8/P1k5/K4p1p/4p3/6PP/5P2/8 b - -|h5h4 a6a7 c6b7 a5b4 e4e3 a7a8q b7a8 f2e3 h4g3
2226|MO|b1a1|r7/p5k1/2r1B1P1/2qpPPN1/1p6/P2b4/P2Q4/K2N3R b - -|c5c1 d2c1 c6c1 a1b2 c1b1
2226|Ms|g7f7|r6r/4pk1n/1q1pN3/pp6/2p1P1pQ/3P2P1/PPPN2P1/R6K w - -|h4h5 f7e6 h5f5
2226|M|b5c6|5r2/pR6/2Pk4/8/8/3p4/P3rPPP/RNB2K2 b - -|e2f2 f1e1 f2e2 e1d1 f8f1
2226|crs|g7g5|r1b4r/ppp2k2/3p1q1p/3P1np1/2B2R2/5Q2/PP3PPP/4R1K1 w - -|e1e6 c8e6 d5e6 f7g6 f4f5 f6f5 c4d3
2226|g|d3e4|4r1k1/3q2p1/7p/1ppbrPP1/1p1pB2P/1P6/P1Q2N2/4RRK1 b - -|d5e4 e1e4 d4d3 c2d3 d7d3 f2d3 e5e4
2227|D|b7b6|8/3b4/1R1k4/2p2P2/p1Pp2PK/2r4P/P1B5/8 b - -|d6c7 f5f6 c3c2
2227|D|e2c4|r1b1k2r/p4pp1/2p5/1p2P3/2B1n1pq/2P5/P4PPN/R1BQRNK1 b kq -|h4f2 g1h1 e4g3 f1g3 f2g3 c4f7 e8f7 e1f1 f7e8
2227||d4e2|r4rk1/1bp2ppp/p2b4/3n3q/8/2PP1N2/PP2NPPP/R1BQ1RK1 b - -|d5c3 e2f4 d6f4 b2c3 b7f3
2228|k|a8b8|1r2r1k1/p6p/6pP/1p1R4/1qn5/1P2BQ2/P1P2P1b/1K5R w - -|d5d7 e8e7 f3d5
2229|D1|e4f5|8/8/6p1/2p1kP1p/7P/3K2P1/5P2/8 b - -|g6f5 d3c4 e5d6 f2f3 d6c6
2229|MacrsO|b5f1|5Rrk/1pp3r1/1p1pP2p/3P4/1P5q/8/PQ4P1/1B3bK1 w - -|b2g7 h8g7 f8f7 g7h8 f7h7
2230|M|f1f2|5Q2/p1p4R/6p1/8/2b3kP/2q5/5KP1/8 b - -|c3d4 f2e1 d4e3 e1d1 c4b3
2230|d|d1c1|5rk1/pb3ppp/1pqNp3/3nP3/7P/P5P1/1P2B1P1/2Q2RK1 b - -|d5c3 e2f3 c3e2 g1f2 c6c1
2230|x|c2b1q|2r2k1r/p5pp/P3Qb2/2q2p2/5P2/2R5/6P1/1q2R2K w - -|e6c8 c5c8 c3c8 f8f7 c8c7 f7g6 e1b1
2231|1|a7b6|k7/6p1/1p4p1/P1p3P1/2P1p2p/1K2P2P/8/8 w - -|b3a4 a8b7 a4b5 b6a5 b5a5 b7c6 a5a6
2231|M|g8f7|8/p3qk2/1p2p2Q/3p1r1P/3P4/2n2p2/PP6/2K3R1 w - -|h6g6 f7f8 g6g8
2231|h|c2h7|r2q1rk1/pp3ppB/2pb4/3n3b/3P4/1P3N1P/P4PP1/R1BQ1RK1 b - -|g8h7 f3g5 d8g5 c1g5 h5d1
2231||c5d7|3r4/1R1N2pp/p2kp3/5p2/1P6/8/P4PPP/6K1 b - -|d8d7 b7d7 d6d7 g1f1 d7c6 a2a4 c6d5 b4b5 a6b5
2232|Ms|h3f3|1r1r1k2/p4p1R/2p1p3/1b6/2pP1n2/5q2/PPQ5/2K3R1 w - -|h7f7 f8e8 g1g8 e8f7 c2h7 f7f6 h7g7 f6f5 g7e5
2232|P6|h7g6|8/4Qp2/p3qPk1/6pp/2PK4/8/8/8 w - -|e7e6 f7e6 d4e5 h5h4 e5e6 h4h3 f6f7 h3h2 f7f8q h2h1q f8g8
2232|ads|b8b6|3q3k/3bN1pp/1r1P1r2/pp1BQ3/P1p5/6RP/1P4P1/6K1 w - -|g3g7 h8g7 e5g5 f6g6 e7f5 d7f5 g5d8
2232|cr|f7e8|4k3/1R2b3/8/1p2KP2/1P5p/P7/4b3/8 w - -|f5f6 e7d8 f6f7 e8f8 b7b8 f8f7 b8d8
2233|c|a5a4|r7/1kq2p2/2p5/1pQbPP2/p3p1P1/2P1B3/5K2/1R6 w - -|c3c4 d5c4 c5c4
2233|gd|c2c3|r1bq1rk1/pp4pp/4p3/3nNp2/3b1B2/2PB1Q2/PP3PPP/R3K2R b KQ -|d5f4 f3f4 d4e5 f4e5 d8d3
2233|p|b3b7|r4rn1/1Qpq2bk/p1np3p/4pp2/7B/2PPNB1P/PP3PP1/1R3RK1 b - -|e5e4 d3e4 f8b8 b7a8 b8a8
2233||e4f3|rn3rk1/1pp3p1/1b1p4/p3p2p/P2P1q1R/1PP2b2/1B3PB1/R2QK3 w Q -|h4f4 f3d1 g2d5
2233||h1d1|5rk1/p5pp/b4p2/8/1b1p4/1P2qPQ1/PBP3PP/RK1R4 b - -|d4d3 a2a3 d3c2
2234|afs|d4d7|5r1k/1b1Q3p/pp4p1/4q3/1PB5/2N5/P5PP/2R4K b - -|b7g2 h1g2 e5g5 g2h1 g5c1
2234|p|f6d7|2r2rk1/1p1nbpp1/pqb1p2p/3pN3/PP3B2/2P1P2P/3N1PP1/1R1Q1RK1 w - -|b4b5 d7e5 b5c6 b6c6 f4e5
2235|M|c7b8|1K6/4kpQ1/7p/1pq1nB2/p7/2P5/P7/5R2 b - -|e5c6 b8b7 c6d8 b7a6 c5c6 a6a5 d8b7 a5b4 c6c5
2235||f4h3|8/6pp/p1p2pk1/1p2pN2/4P3/P4PPn/1r6/3R3K w - -|d1d7 g6h5 d7g7 h3f2 h1g1
2236|eas|b1b2|r3k1r1/p1p2p1p/bp2p3/5q1p/2PP3P/N3P3/PQ1K1P2/R5NR b q -|f5f2 g1e2 f2e2 d2e2 g8g2 e2d3 g2b2
2237|1|h3h4|8/7p/6p1/pp3pP1/4pP1P/kP2P3/P7/1K6 b - -|a5a4 b3a4 a3a4
2237|MrO|h6g6|r7/5pr1/4b1k1/p2p1N2/2pP4/P1P4R/1q4BP/5RK1 w - -|h3h6 g6g5 h2h4 g5g4 f5e3 g4g3 f1f3
2237|Ms|g8g7|1n2k3/2p1bprQ/1pq1p3/1p6/2p1N3/r6P/5PP1/3RR1K1 w - -|e4f6 e7f6 h7h8 g7g8 h8g8 e8e7 g8d8
2237||d6e6|r3k2r/1p2n1bp/p1n1Qqp1/2p5/P1B1P3/2N5/1PP2PPP/R1B1K2R b KQkq -|f6e6 c4e6 c6d4 c1e3 d4e6
2238|D|d6e4|1r3rk1/5p1p/1p4p1/2pPQ3/2P1N3/q5Pb/5P1P/3RR1K1 b - -|a3f3 e4f6 g8h8 f6d7 f7f6 e5e4 f3e4 e1e4 h3d7
2238|M2asO|a1e1|r5r1/5k1p/2b2p1B/2Q2P2/3p4/8/PPP3PP/4RRK1 b - -|g8g2 g1h1 g2g1 h1g1 a8g8 h6g5 g8g5 g1f2 g5g2
2238|kq|h3g2|r3k2r/p1bqn2p/2p2pp1/2Pp4/3P3n/2NBB3/P3QPb1/1R2NRK1 w kq -|e1g2 d7h3 f2f4 h4g2 f1f3
2238|q1|g3f4|8/8/1p6/7p/1kP1pK2/1P2P2P/8/8 b - -|b4b3 f4e4 b3c4 e4f4 b6b5 e3e4 b5b4 e4e5 c4d5
2239|MsR|c8c6|7r/1b2qpk1/pnr2N1p/1p2PQ2/2ppPR1P/1P1B4/P5P1/7K w - -|f5h7 h8h7 f4g4 g7h8 g4g8
2239|Mvas|a7a5|rnb4r/5R1p/1pk1p1p1/p1p5/4P3/1QP5/PP2q1PP/3R3K w - -|d1d6 c6d6 b3b6 d6e5 b6c5 e5e4 c5d4
2240|adf|f6e4|4r1k1/3p1ppp/1q6/3B4/r3n3/1N1Q4/1PP2PPP/5RK1 w - -|d5f7 g8f7 d3d7 e8e7 d7a4
2241|D|e3e6|2r5/pp2rk2/4R1p1/5p2/B1pq1P2/6Q1/PP4P1/4RK2 b - -|e7e6 e1e6 f7e6 g3g6 e6e7
2241|c|c3a1|R7/1p2nkpp/3pNr2/1PpP1p1q/2P1pP2/3nP3/3N2PP/Q5K1 b - -|h5e2 d2f1 e2f2 g1h1 d3e1 a1e1 f2e1
2241|f|d2d3|8/2R4p/6p1/5nP1/r3NP2/2pk1K2/8/8 w - -|e4c5 d3d2 c5a4 c3c2 c7d7
2242|e|d2d8|3R4/pb4pk/1p5p/4n3/8/1Q2PqP1/PPR2P1P/5K2 b - -|f3h1 f1e2 b7f3 e2d2 h1d1 d2c3 d1d8
2242|f|f4d6|7k/2n3pn/3Bbqrp/2p5/3Pp3/1BP4P/1P3PPK/Q3R1N1 b - -|f6f2 e1e2 g6g2 h2h1 g2g1 a1g1 f2e2
2242||b1b4|8/7p/2K1P1p1/2b5/Qqk5/5P1P/8/8 w - -|a4c2 c4d4 c2e4 d4c3 e4e5 c3d2 e5c5
2242||f3f6|r5k1/1p3ppp/p2q1R2/P1pP2B1/2P1r2Q/7P/2P3P1/R5K1 b - -|d6e5 f6f1 e4h4
2243|5|g3g4|8/7p/2k1p1p1/3pPp2/NK1PnPP1/Pp5P/1P6/8 b - -|f5g4 h3g4 h7h5 f4f5 e6f5 g4h5 g6h5
2243|r|e4b1|6k1/1p2b3/p1p4P/P2p1p2/1P1P1Rb1/2P3Q1/8/1q4K1 w - -|f4f1 b1c2 g3e5 e7f8 e5e6 g8h7 e6f7 h7h6 f7f8
2244|4|b3b4|8/1p4p1/1B1b4/2pP4/1PP3p1/P1k5/4K1P1/8 b - -|c3c4 b4c5 d6c5 b6c7 c4d5
2244|6|a6a5|6k1/2Q2p1p/6p1/pp1P4/8/2P3P1/1q3P1P/6K1 w - -|c7b8 g8g7 b8e5 f7f6 e5e7
2245|2|d2e4|r4r1k/pQ4p1/2N3np/3B2qb/4Np2/P1PP2PP/1P3K2/R1B4R b - -|f4g3 f2e1 g5d5 c1h6 g7h6
2245|D3|a2a3|r7/2kp3p/6p1/2PP1p2/P2K1P2/Rp4P1/7P/8 b - -|b3b2 a3b3 a8b8 d5d6 c7c8 b3b2 b8b2
2245|Mrs|g1g2|5r1k/pp4pp/7q/3QN3/3P2B1/6B1/PPr3RP/R3K3 b Q -|h6e3 e1d1 c2c1 a1c1 f8f1 g3e1 f1e1 d1c2 e1c1
2245|er7|b2b1|1k5r/5p2/2P1p1p1/3pP1P1/5PP1/Q1P3Kp/8/1r6 w - -|a3d6 b8a7 d6d7 a7b6 d7b7 b6c5 b7b1
2245|e|g4g5|4r3/p5k1/1p1R2p1/1PpB2Kp/2P4P/4r3/P7/5R2 b - -|e3e5 g5f4 e5f5 f4g3 f5f1
2245|vP4|f5g4|8/8/8/Bp6/p5KP/Pkp5/8/8 b - -|c3c2 a5d2 b5b4 d2b4 c2c1q
2245||f2c5|3r3k/4p2n/7p/p1qP1ppP/1p3r2/3Q1P2/PP1R2P1/1K5R w - -|h1c1 c5d6 g2g3
2246|D5|g7g5|8/3n4/1p2k2p/pP3pp1/P1NK2P1/5P1P/8/8 w - -|g4f5 e6f5 d4d5
2246|M2rs|g1h2|5r2/1p4k1/p5p1/4q3/1Q2B1p1/6n1/PP3P1K/2R1R3 b - -|g3f1 h2g1 e5h2 g1f1 f8f2
2246|e|e2f2|2kr3r/1R6/2p1p3/2N4p/1PqP1p1P/5P2/1P3K2/Q6R b - -|c4d4 f2g2 h8g8 g2f1 d4d1 a1d1 d8d1 f1e2 d1h1
2246|v|f8h8|r6r/4n1bR/6k1/2p1p1P1/1p1p2N1/pP3P2/K1PBP3/7R w - -|g4e5 g6f5 h7g7 h8h1 g7e7 h1d1 e5c4
2247|Mc|e2d4|8/8/2N2pkp/3P2pn/3NP3/1r1n2PK/7P/5R2 b - -|h5f4 f1f4 d3f4 h3g4 h6h5
2247|Ms|d5a5|5r2/4N1bk/p2p2pp/q3p3/P7/5N2/5PPP/1Q4K1 w - -|f3g5 h6g5 b1g6 h7h8 g6h5 g7h6 h5h6
2247|Ms|f7e7|2k4r/ppp1Q3/3p1npr/8/4P3/2N2P1q/PPP2PRP/R6K b - -|h3h2 g2h2 h6h2 h1g1 h2h1 g1g2 h8h2 g2g3 f6h5 g3g4 h2g2
2247|m|d6d3|r7/pbpk2pp/8/1P3r2/P4n2/1Q1q1N2/3B1PPP/2R3K1 w - -|c1c7 d7d8 b3d3 f4d3 c7b7
2247|qD1|f2f3|8/7p/8/5k2/4p2P/5PK1/8/8 b - -|e4e3 h4h5 h7h6 f3f4 f5e4 f4f5 e4d3 f5f6 e3e2 g3f2 d3d2
2247|va4|g5g4|8/1p5p/2p1k3/b3Bp2/P3PPp1/3KP2P/8/8 w - -|e4f5 e6f5 e3e4 f5g6 h3g4
2248|Mas|d4c3|rnb3r1/p4pk1/2pQ2p1/q5P1/4P3/1Pp2B2/PP6/R3K2R w KQ -|h1h7 g7h7 d6h2 c8h3 h2h3 h7g7 h3h6
2248|f|b3c5|6k1/3P1n1p/4Q3/2n2p2/p1p2B2/P2q1PKP/8/8 w - -|e6e8 g8g7 f4e5 f7e5 e8e5 g7f7 e5e8
2248|p|a1a2|rnb1kbnr/pp4pp/8/2p2p2/2N1p3/1P2P1PP/q1P1NP2/2BQKB1R w Kkq -|c1a3 c8e6 e2c3 a2a3 c4a3
2248|vPr|f7f5|1r1k4/1P6/2KP4/5p2/3N4/6p1/8/8 w - -|d4e6 d8e8 d6d7 e8f7 d7d8q
2249|Mf|d2h6|3r3k/5Qbp/6PB/8/3r3P/P2p1p2/1P4P1/1R5K b - -|d4h4 h1g1 g7d4 h6e3 d4e3 g1f1 h4h1
2250||e2e4|r3k2r/2p2ppp/p1N1b3/8/3BQ3/q1P5/2P4P/1K1R3R b kq -|e8g8 d4c5 a3c5
2251|1|a2a3|8/8/pp3k1p/2p2P2/2P2K1P/P7/8/8 b - -|b6b5 c4b5 a6b5 h4h5 b5b4 a3b4 c5b4 f4e4 b4b3 e4d3 f6f5
2251|MfsB|e2f4|1R4nr/5pk1/1B1p1b2/3N3p/4PN2/3B2Pb/1qP4P/3Q2KR b - -|b2b6 b8b6 f6d4 d5e3 d4e3
2252|as|f5e3|5rk1/pp4pp/4P3/2qR2Q1/2p1B3/4n3/PP4PP/7K w - -|e4h7 g8h7 g5h5 h7g8 h5f7 f8f7 e6f7 g8f7 d5c5
2252|q1|f5f6|8/3k4/5K2/1p6/6P1/8/8/8 b - -|b5b4 g4g5 d7e8 g5g6 e8f8 g6g7 f8g8 f6e5 b4b3 e5d4 b3b2
2252|s|e8d8|r2r2k1/p5pp/2pbRp2/3p4/P2P1PQ1/2N5/1qP3PP/4R1K1 w - -|e6e7 d6e7 e1e7 b2c1 c3d1 c1d1 g4d1
2253|MP1|a3a2|8/8/6p1/7p/7P/5P2/p7/k1K5 w - -|c1c2 g6g5 h4g5 h5h4 g5g6 h4h3 g6g7 h3h2 g7g8q h2h1q g8g7
2253|Mads|g7h6|1r2brk1/3q4/4p2p/p2pPpN1/3n1P2/2N3R1/PP4RP/6K1 w - -|g5f7 g8f7 g3g7
2253|g|d3e5|1r1r2k1/1pq2ppp/p2bp3/P1p1n3/2P1N3/2B1P3/4QPPP/1R1R2K1 w - -|d1d6 d8d6 c3e5
2253|h|g7e5|6rk/3r1p1p/pq2p3/1p2bpB1/3P3Q/5N1P/PP4P1/R5K1 w - -|f3e5 g8g5 e5d7
2253|q6|g4e4|8/p4p2/1pk3p1/4q3/1P2Q3/2P2P1P/6P1/6K1 b - -|e5e4 f3e4 a7a5 g1f2 a5a4 f2e3 a4a3
2253|r|d8d7|4k3/3r1q2/1p5Q/p3p3/8/8/7P/2R3K1 w - -|h6h8 e8e7 h8e5 f7e6 e5g7
2253|zqD1|a6a5|8/5k2/1p4p1/p5K1/PP6/5P2/8/8 w - -|b4b5 f7g7 f3f4 g7f7 f4f5 g6f5 g5f5 f7e7 f5e5 e7d7 e5d5
2254|iv|e2h2|2r2rk1/1b6/4p1p1/1p1pP1P1/pq1N1P2/nP3B2/PKP4Q/3R3R b - -|b4c3 b2c1 c3a1 c1d2 a1d4 d2e2 c8c2
2254|m|d3e4|2b2k1r/p2q1ppp/5n2/1Np5/4PP2/1P6/P1P3KP/R2Q1B1R b - -|d7h3 g2f2 f6e4 f2e1 h3h4
2255|Mrs|e6e7|r2q1b1r/1p1bk2p/p1p5/2P2Q2/3p1p2/4N3/PP4PP/5RK1 w - -|e3d5 c6d5 f1e1 d7e6 f5e6
2255|es|f8f6|1R6/6kp/5rp1/p3Qp2/3P3q/2r5/P5RP/7K w - -|e5e7 g7h6 g2g6 h7g6 b8h8 h6g5 h8h4
2256|Mr|b8c8|2k4r/p4pp1/5p2/pQNp4/3P4/4P1Pq/7P/6K1 w - -|b5c6 c8d8 c5b7 d8e7 c6d6 e7e8 d6d8
2256|Mr|e2f3|8/1p6/1P1Q4/3P1qk1/4p3/4PBp1/6K1/6B1 b - -|e4f3 g2g3 f5g4 g3f2 g4g2 f2e1 g2e2
2256|afqs|a7d4|2k4r/2p2ppp/2p5/8/3Bn3/7P/PP3PP1/3R2K1 b - -|h8d8 f2f3 e4g3 d1d2 d8d4 d2d4 g3e2 g1f1 e2d4
2256|dq|a4c5|4q1rk/pp2pp1p/1bbp3B/2n2P2/2P1N3/5Q1P/P5B1/3R3K w - -|f3c3 f7f6 e4f6 c5a4 c3a1 g8g2 f6e8 h8g8 d1d5 g2g1 a1g1
2256||d2g5|1r6/b4kpp/3pbn2/4p1Q1/2P1P2P/1PN4q/P3NP1P/R1B2RK1 b - -|f6g4 c1f4 h7h6
2257|M|c7c6|r2q3r/pp2kp2/1bpp1N1p/4p1p1/8/2P2QP1/PP4PP/5R1K w - -|f6d5 e7d7 f3f5 d7e8 f5f7
2257|f|a1d1|8/6pk/7p/4qp2/1p1n4/2pQ4/2P2PPP/3R2K1 b - -|b4b3 c2b3 c3c2 d1c1 d4e2 g1f1 e2c1 d3c2 e5b5 c2c4 b5c4
2257|qr5|d2e1|6k1/8/P3n3/8/1PNpp2p/8/2P5/4K3 b - -|h4h3 e1f1 e4e3 a6a7 e6c7 a7a8q c7a8 c4e5 e3e2 f1e2 h3h2
2258|2s|a8f8|5r2/p2b2kp/2p2rp1/1pq3N1/5N2/P5Q1/1PP3PP/5R1K w - -|f4h5 g6h5 g5e6 g7f7 f1f6 f7f6 e6c5
2258|p|f4e4|8/5p1k/2p4p/3pPR1q/3PQ2P/2P3K1/6P1/r7 b - -|d5e4 f5h5 h7g6 h5h6 g6h6
2258|va|d4d5|r2q1bk1/p4p1p/6p1/3Q4/8/1p3P2/PPP3PP/2KR3R b - -|f8h6 c1b1 b3c2 b1c2 a8c8 c2b1 c8c1 d1c1 d8d5
2259|d|d4c3|r1b1k1nr/ppp2ppp/6n1/4P3/8/2qB4/P1P3PP/R1BQ1R1K w kq -|d1f3 c8e6 d3b5 c7c6 f3c3
2259|if|d6e5|7r/2q3pp/2p1p1n1/2N1kp2/1QP5/8/PP4B1/3b1K2 w - -|b4c3 e5d6 c3d4 d6e7 d4g7
2259|xf|f2d3|2r4r/pBP2ppk/4pq2/3p3p/4b1nP/3n1N2/P2N2P1/R1Q1R1K1 w - -|d2e4 d5e4 b7e4 g7g6 e4d3
2261|Mr|b7c8|2kr1b1r/p2n1ppp/1p2b3/8/4Q3/8/qB3PPP/3RR1K1 w - -|e4c6 c8b8 b2e5 d7e5 d1d8 e6c8 c6c8
2261|M|h8g7|8/1k1b2Q1/1q2p3/3pP3/r2NnP1P/Pp6/1P6/1KR4R b - -|e4d2 b1a1 a4a3 b2a3 b6d4 c1c3 d4c3
2261|ds|f1f2|6rk/1pp4q/p3p2B/1P2P2Q/P2P4/4n2P/5RP1/6K1 b - -|h7b1 g1h2 g8g2 f2g2 e3f1 h2g1 f1g3 g1f2 g3h5
2262|g|d2f4|r2qr1k1/bpp1nppp/4b3/1P6/2N2Q2/2PP1N2/4BPPP/R4RK1 b - -|e7g6 f4d2 e6c4 d3c4 d8d2 f3d2 e8e2
2262|q3|d5c4|r2r2k1/5ppp/1pP1p3/4P3/p1p5/8/P4PPP/3R1RK1 w - -|d1d8 a8d8 c6c7 d8c8 f1d1 g8f8 d1d8 f8e7 d8c8
2262|zq1|f5f6|8/8/2p1pk2/2Pp3p/3P3P/5K2/6P1/8 w - -|f3f4 e6e5 d4e5 f6e6 g2g3 d5d4 f4e4
2263|2|f4g6|k4r1q/pp6/4p1N1/2Q2np1/3P4/1P3KP1/P4P2/2R5 b - -|f5h4 f3e2 h4g6
2263|p|g6h6|6r1/8/2p1kn1R/p4p1p/3PpP2/BP2P3/P4P2/4K3 b - -|e6f7 d4d5 f7g7 h6h5 f6h5
2264|D|g5f6|r2q2k1/bpp1r1pp/p1n1bB2/4p3/1PB1N3/2PP1Q1P/P4PP1/R3K2R b KQ -|g7f6 f3g4 g8f7
2264|Mas|h7g8|r2q1rk1/pp1bb1p1/2n1p3/3p2P1/2pP1P2/2P5/PP1N1PP1/R2QK2R w KQ -|h1h8 g8h8 d1h5 h8g8 g5g6 f8f4 h5h7 g8f8 h7h8
2265|D7|b3b2|5r2/p2R3p/6pk/2R5/3PP2P/5P2/1p4PK/q7 w - -|c5c7 f8h8 g2g4
2265|Mks|a2b3|3rk2r/pp3ppp/8/2b1Pb2/1q3Q2/1PN2NP1/1P4BP/2KR3R b k -|b4c3 b2c3 c5a3
2265|kc|c7b7|4r2k/1Q4p1/p7/3p2qp/3P4/2P5/PP4PP/5RK1 b - -|g5e3 g1h1 e3f2 b7a6 e8e1 a6c8 h8h7 c8f5 f2f5
2265|q|a1e5|r4r2/bpp2p1k/p1n3p1/2PNqb2/P4Q2/1P5P/5PP1/2B2RK1 w - -|f4h4 h7g8 d5f6 e5f6 h4f6 a7c5 c1b2 c5d4 b2d4 c6d4 f6d4
2265|z1|e7f8|5k2/5p2/4p2K/5pP1/3P4/4P3/8/8 w - -|h6h7 f8e8 h7g8 e8e7 g8g7
2266|dfs|c8e6|r7/1p4kp/p3b1p1/4p3/P1PbN2q/5Q1P/4B1P1/5R1K w - -|e4g5 h4g5 f3b7 g7h6 b7a8
2266|vas|d3c4|1r3qk1/p5pp/2p1p3/3pnb2/2P4Q/8/PPPN1PPP/2KR3R b - -|b8b2 c1b2 f8b4 d2b3 e5c4
2266||a2a3|8/6pk/1P4pp/p7/1bQ3P1/P2P1qBP/1P2rP2/R5K1 b - -|b4d6 c4e4 e2e4
2267|4|b6a5|8/3B4/7b/K1p5/P5p1/2P2p1k/1P3P1P/8 b - -|h6e3 a5b5 e3f2
2267|Mq3|e6e7|8/4P2k/5pr1/pp1r4/2p4K/P1P5/2P1R3/4R3 b - -|d5g5 e7e8q g6h6 e8h5 h6h5
2267||f8g8|6k1/pp6/2p1N1p1/7p/3r4/3n3Q/PPq3PP/R6K w - -|h3f3 d3f2 h1g1 d4d1 a1d1 c2d1 g1f2
2268|Ma|c3b1|1R3rk1/3r1p2/p1pNp1p1/2P1Q3/3P4/q7/P4P1P/1n5K w - -|b8f8 g8f8 e5h8 f8e7 d6c8
2268|P|f8f4|8/8/8/7N/4kR2/8/3K2p1/r7 b - -|e4e5 f4g4 g2g1q g4g1 a1g1 d2e3 g1g5
2268|ievfr|h8f8|2r1kr2/pp1qb2p/6pQ/2pNp3/3nP3/1P1P3P/PBP3P1/5RK1 w - -|f1f8 e7f8 d5f6 e8e7 h6h7 e7f6 h7d7
2268|q|d1d7|k6r/1b1R1Qpp/p4p2/1pq5/8/1B6/PPP2PPP/6K1 b - -|c5g5 f2f3 g5e3 g1f1 h8e8 f7e8 e3e8
2269|Mv|f7d5|r1b1k1nQ/pppp4/2n2B2/3q4/8/2P3P1/4BK2/8 w q -|e2h5 d5h5 h8g8
2269|vac|c3d5|4r1k1/pp3ppp/2p2n2/3NnQ2/1b1q4/3P2P1/PPPB1P1P/2K1RB1R b - -|b4d2 c1d2 e5c4 d2d1 c4b2 d1c1 e8e1
2269|zD1|b6b5|8/8/2k4p/ppp2p2/2P2Pp1/1P1K2P1/P6P/8 w - -|c4b5 c6b5 d3c3 h6h5 a2a3
2269||b5d4|r2qkb1r/5ppp/2pp1n2/p3p2b/B1PnP3/5N1P/1P1P1PP1/RNBQR1K1 w kq -|g2g4 h5g4 h3g4
2270|Mxc|f3e5|2kr2r1/ppp4p/4pp2/1Pb1N3/3Pq1b1/8/P3B1PP/R2QR1BK b - -|g4h3 e2f3 h3g2 f3g2 e4g2
2270||a8f8|5r2/7k/3pP1pp/p1pP2q1/PpP3rn/1P6/4RRBP/3Q2K1 w - -|f2f8 g4g2 g1h1
2271|Mds|f8h8|r6r/4pp2/pq1p1kp1/1ppnnPN1/4P1PQ/3P4/PPP4P/R4RK1 w - -|g5e6 h8h4 g4g5
2271|fs|g5e7|5rk1/1p1nqpp1/7p/p1rPPP2/2p5/PP6/4QR1P/6RK w - -|g1g7 g8h8 e2h5 h8g7 f5f6 d7f6 e5f6 e7f6 f2f6
2271|s|e5f3|2b1r1k1/4b3/3pp1p1/6P1/3pPN1Q/3q1nN1/1r4BK/R4R2 w - -|f1f3 d3f3 a1f1 b2f2 f1f2 f3f2 f4g6
2272|2|b8b7|4r3/pkpr3p/1pN5/2q3p1/2P1Q3/6P1/P4P1P/1K6 w - -|c6d8 b7a6 e4b7 a6a5 d8c6 c5c6 b7c6 e8e5 c6d7
2272|3|e8e7|8/2R1r3/4k2p/6p1/2PK4/8/7P/8 w - -|c7e7 e6e7 d4e5 h6h5 e5f5
2272|Mds|f1e1|5rk1/5ppp/3r4/2q1N3/4nP2/1Q2p3/P5PP/1R2R2K b - -|e4g3 h2g3 d6h6 h1g1 e3e2 b3e3 c5e3
2272|Mr|c2d1|2r3k1/5pp1/p6p/5q2/8/1QN1p3/PP2R3/1R1K4 b - -|f5f1 e2e1 f1d3 d1c1 d3d2
2272|q|c6e6|5k2/5p2/1p2RPp1/7p/1KP4P/8/8/8 b - -|f7e6 b4b5 g6g5 h4g5 h5h4 b5b6 h4h3 c4c5 h3h2
2272|x|e8e1|6k1/pp3qpp/3p1b2/3r4/2Q3B1/1P5P/P4PP1/2R1r1K1 w - -|c1e1 d5e5 c4c8 f7e8 c8e8 e5e8 e1e8
2272||b6d7|4r1k1/2Bnbppp/4b1q1/p1p5/1pPr4/1P2RB2/P3Q1P1/4RNK1 w - -|f3h5 g6f6 e3e6 f6e6 e2e6 f7e6 h5e8
2273|1|e6f7|8/5k2/1pp2pp1/7P/pP2P1P1/P4K2/8/8 w - -|h5h6 g6g5 e4e5 f6e5 f3e4 f7g6 e4e5 c6c5 b4c5 b6c5 e5d5
2273|5|e6e5|8/1n6/KPk5/3ppp2/8/2P5/1N6/8 w - -|b2d3 b7d8 d3e5 c6c5 e5f7 d8c6 b6b7 c6b8 a6a7
2273|as|h8g8|r5r1/pp3kp1/4bp1p/2qp3P/8/1P4Q1/P1PN2PK/4R2R w - -|g3g6 f7e7 e1e6 e7e6 h1e1 e6d6 g6f7 g8e8 e1e8 a8e8 f7e8
2273|f|b6f2|5rk1/pp4pp/2n2P2/6P1/7q/2B2Q2/P4b1P/6RK w - -|f3d5 f8f7 g5g6 h7g6 g1g6 h4h7 g6g7 h7g7 f6g7
2273|z1|f5g4|8/4k2p/5p1P/8/5PK1/8/8/8 b - -|e7e6 g4f3 e6f5 f3g3 f5g6
2274|h|c3d5|r3k1nr/pp3ppp/2p2q2/3N1b2/1b1P4/3Q2B1/PPP1NPPP/2KR3R b kq -|c6d5 d3b5 f6c6 b5c6 b7c6
2274|kDs|c1g5|2kq3r/bpp1n1p1/5n2/NP2p1B1/P3p1p1/2PP4/5PPP/R2Q1RK1 b - -|h8h2 g5f6 d8h8
2274|kc|d5d4|7R/1pbrk3/p3b1r1/6P1/3p3P/8/PPP1R3/1K2B3 w - -|h4h5 g6g5 e1h4
2275|3|f4f5|8/6p1/5p1p/p2k1P2/Pp6/1Pr1RK1P/4PP2/8 b - -|d5d4 f3g4 c3e3 f2e3 d4c3 e3e4 c3b3
2277|qD1|h6g5|8/2k5/2p2p2/2K2Pp1/7P/8/8/8 w - -|h4h5 g5g4 c5d4 c6c5 d4e3 c5c4 h5h6 c4c3 h6h7 c3c2 e3d2 c2c1q d2c1
2277|x|b5c4|2r3k1/2r2pp1/1q2p2p/p2b4/PpBPp2P/4P3/1PR1QPP1/2R3K1 b - -|b4b3 c4b3 d5b3 c2c7 c8c7 c1c7 b6c7
2278|Mas|e2e3|r5k1/5Rp1/4P1Pp/r5p1/1pB1Q3/1Pq1R3/P5P1/1K6 b - -|c3a1 b1a1 a5a2 a1b1 a2a1 b1c2 a8a2 c2d3 a1d1
2278|Ms|g3h3|N4rk1/pp4pp/3q2B1/n5p1/2PP3P/P2QnP1K/1P6/R5NR b - -|f8f3 g1f3 g5g4
2279|D5|b1c2|n7/P1p5/4K3/3p4/3P4/8/2k5/8 w - -|e6d5 c2b3 d5c6 b3b4 c6b7 a8b6 b7c7 b4b5 c7b7 b5a5 d4d5
2279|e|f7g6|r1bk1r2/ppp1n3/6B1/4b1Bp/4P3/2P4P/PP4P1/RN2K2R b KQ -|f8g8 g5e7 d8e7 g6h5 g8g2
2280|Md|b5b4|5k2/pb4Rp/1p6/3pB2q/1Q1P3b/P3P1pK/1P1N1rB1/8 b - -|h4e7 h3g3 h5h4
2280|Mq|f4f5|r7/pRpn3k/5p1P/4pK2/2n1P2Q/5P2/1PP3r1/7R b - -|a8e8 b2b3 c4e3
2280|m|c3b5|r1bq1rk1/p3nppp/2p1p3/1N6/1n1PB3/4PN2/PP3PPP/R2QK2R b KQ -|f7f5 e4b1 c6b5
2280|v|g1h2|2k3r1/1pp4r/p5n1/5p2/2PR1B1p/1P5P/P4PPK/3R4 b - -|c7c5 d4d5 g6f4 d5c5 c8b8
2281|Mcf|e3f3|2k1rq1N/ppp4p/6p1/8/2PP3b/5Q1P/PP4P1/RN4KR b - -|e8e1 g1h2 f8d6 g2g3 e1e2 h2g1 d6d4 g1f1 d4d1
2281|Mc|g8h7|2R5/r5pk/p2qp2p/3p1p2/3P1PPQ/4P2N/Pr1p3P/6K1 w - -|h3g5 h7g6 h4h5 g6f6 g5h7 f6e7 h5e8
2281|Ms|e2f3|3k4/1p5p/3pb3/q7/P2P4/4PK2/2Q2PrP/R6R b - -|a5h5 f3g2 e6h3 g2g3 h5g4
2281|P|d5c4|r1bqkbnr/pp3ppp/6P1/8/2p1P3/8/PP4PP/R1BQK1NR w KQkq -|g6f7 e8e7 f7g8n e7e8 d1h5
2281|pD|a8b7|3q3r/pBpnb1pp/b1Qp1n2/k3p3/p3P3/2P5/P2P1PPP/1RB1K1NR b K -|d7b8 b7a6 b8c6 a6e2 a7a6
2282|Pqs1|c5d4|8/7p/6p1/7P/1p1k1PP1/1K6/8/8 w - -|f4f5 g6f5 g4g5 f5f4 g5g6 h7g6 h5h6 f4f3 h6h7 d4e3 h7h8q
2282|fDr5|d3b2|8/8/8/5p2/2pk4/1p3P2/1N1K2P1/8 b - -|c4c3 d2c1 c3b2 c1b2 f5f4
2282|fD|g7g2|r4kr1/ppp2p2/7n/1b6/3P4/4PN2/PPQ2PqP/R3K2R w KQ -|c2c5 f8e8 c5b5 c7c6 b5e5 e8d7 e1e2
2284|1|h4g5|8/1p3K1p/5p2/6P1/P5P1/Pk6/8/8 b - -|f6g5 a4a5 b3a3 a5a6 b7a6
2284|D6|b3b4|8/1p2q2p/3k2p1/3p4/PP1Q4/7P/6P1/7K b - -|e7e1 h1h2 e1e5 d4e5 d6e5 h2g3 e5d4
2285|Mds|f8e7|7r/3pbp2/pn2k1p1/4P1P1/1p2R1Pn/6B1/q1r4P/3R1Q1K w - -|f1f6 e7f6 e5f6
2285|mPs|a7a6|4r1k1/5p1p/RQbq2p1/3p4/2p5/3B1N1P/P5P1/7K b - -|c4d3 b6c6 e8e1 f3e1 d6c6 a6c6 d3d2 e1f3 d2d1q
2285|vPr3|e6e7|8/4P3/p5R1/k7/5PP1/rp6/8/6K1 b - -|b3b2 e7e8q b2b1q g1f2 b1c2 e8e2 c2g6
2285|vf|c3d3|8/pp4kb/3q2p1/2pP2Q1/n2nP3/P2K4/1P2BP2/R6R b - -|d6a6 d3e3 a6e2 e3f4 e2f2 f4e5 d4f3 e5d6 f3g5
2285|v|e5d6|4Q3/3N1ppk/3qp2p/p4b2/P3B2P/6P1/1r3P2/6K1 w - -|d7f8 d6f8 e4f5 h7g8 f5h7 g8h7 e8f8
2286|3|d6d5|8/5R2/R3r3/3kp3/7p/2PK3P/pr6/8 w - -|c3c4 d5c5 f7c7 c5b4 c7b7
2286|6|f2f4|8/5Q2/5p1k/6qP/3P1P2/6P1/2p3K1/8 b - -|g5g7 f7c4 g7b7 g2f2 b7b2
2286||g8f8|1rb1kr2/p1pq1p1Q/4pB1p/3PP3/1nB5/2p2N2/Pb3PPP/1K1R3R w - -|d5e6 c3c2 h7c2 b4c2 e6d7
2287|3|h7h6|8/8/5kpR/p4p2/8/1r2P2P/5PPK/8 b - -|f6g7 h6h4 b3b4 h4d4 b4d4
2287|MaW|f4g4|6kr/pQR2pp1/3q4/8/4R1K1/5P1P/PP6/8 b - -|f7f5 g4f5 h8h5 f5g4 d6g6 g4f4 g6g5
2287|r3|f5f7|4k3/1R3R2/8/8/pP6/rr6/7K/8 b - -|b3b2 h2g1 a3a1 f7f1 a1f1 g1f1 a4a3
2288|Md|g1f1|r5k1/ppp2p1p/8/3P2p1/2Bp1b2/1P6/P2N1P1q/R2QRK2 b - -|h2h3 f1g1 f4h2 g1h1 h2g3 h1g1 h3h2 g1f1 h2f2
2288|c|d3f1|2kr1b1r/ppp2ppp/8/3PN3/2P5/q3P3/6PP/1R1Q1bK1 w - -|d1g4 c8b8 e5c6 b8a8 c6d8 a3e3 g1h1 f1g2 h1g2 e3f2 g2f2
2288|vafs|e4f5|2r3k1/pp4b1/2p2q1r/3PpQn1/2P2pP1/P4P2/1P1B1NKP/2R2R2 b - -|h6h2 g2h2 g5f3 h2g2 f3h4 g2h3 h4f5
2289|s|g8h8|r4r1k/pp1q1ppp/1b2p2B/3pP3/4N1Pn/3Q4/PPP2P1P/R2R2K1 w - -|h6g7 h8g7 e4f6 h4f3 d3f3
2290|MvsC|b2b5|r5k1/pp4pp/3Q2p1/1q1N4/3nP1P1/8/P1P4P/5R1K w - -|d6f8 a8f8 d5e7 g8h8 f1f8
2290|kcs|e2f4|1n1r3r/2p1kpp1/3b2q1/1Q1P4/2P1pN1P/P3P1P1/7K/1RB2R2 b - -|h8h4 g3h4 d8h8
2290||e7g5|6k1/5p2/6p1/4Ppb1/7P/7K/5PP1/8 w - -|h4g5 g8f8 g2g4 f5f4 h3g2 f8e7 g2f3
2291|Mc|f8e7|3rr2R/4k3/1pq1p1Q1/p1b2pP1/2P2P2/3p1RN1/8/7K w - -|h8h7 e7d6 g3f5
2291|p|f7f5|2r1kb1r/1p1n2pp/p2p4/P2Ppp2/4q3/1P2N3/2P2PPP/R2QKB1R w KQk -|a1a4 e4a4 b3a4
2292|D1|f7g7|8/6k1/1p3ppp/1p1p3P/3P1KP1/PP3P2/8/8 w - -|h5g6 b5b4 a3b4 g7g6 b4b5
2292||b3c4|5q2/pp3Pk1/2b2p1p/5Pp1/2Q3P1/7P/1P5K/3R4 b - -|f8b8 h2g1 b8g3 g1f1 c6g2 f1e2 g2f3 e2d2 g3d6
2293|Mas|d3f1|r3nr1k/pp1nNpbp/4R3/4BPPQ/7K/7P/P2p4/5q2 w - -|h5h7 h8h7 e6h6 g7h6 g5g6 f7g6 f5g6
2293|Mv|c2d1|2r5/pp3Qbk/6p1/3N4/2P3P1/qP6/3p1PB1/3b2K1 w - -|d5f6 h7h8 f7g6 d1c2 g6h5 g7h6 h5h6 c2h7 h6h7
2293||d3e2|3r1r1k/1pp3pp/2q5/4PbB1/1b2N2Q/4RN2/1P2KPPP/3R4 b - -|c6c4 d1d3 d8d3 e3d3 f5e4 h4e4 c4e4
2294|M|f4e5|8/7k/2pBQ2p/1bPpKp2/3P4/2P5/5qP1/8 b - -|f2g3 e5f6 g3g7 f6f5 g7g5
2294|ir|d6d7|1k4r1/p2R4/1p6/1P2p3/4Pn1p/P4PqP/8/5QBK b - -|f4h3 g1e3 h3f2 e3f2 g3f3
2295|ds|d2e4|5rk1/5ppp/3b4/8/2QPN2q/4P2b/PP3PP1/R4RK1 b - -|d6h2 g1h2 h3e6 h2g1 e6c4
2295|k|d4e5|1q6/2r2k2/5np1/4Bb2/7P/2Q5/PP2BP2/2KR3R b - -|c7c3 e5c3 b8f4 d1d2 f4e4 e2d3 e4h1
2295|q|e4f3|7k/6rp/R3p3/3pP3/1P1P1p2/P4b2/5P2/5K2 w - -|a6a8 g7g8 a8g8 h8g8 b4b5 f3e4 f1e2 e4g6 b5b6
2295|z1|f2g3|8/1p6/p1p3p1/P2p1kP1/1P1P4/5KP1/8/8 b - -|f5g5 g3g4 g5h4 f3f4 h4h3
2295|z6|g5f6|8/5p2/2k2K2/2P1Q3/1p2P3/1P2q3/8/8 b - -|e3c3 f6f5 c3e5 f5e5 c6c5 e5f4 c5d4
2295||f4g2|5k2/pR4pp/4Q3/3pP1P1/2r5/5q1r/3n1PNP/5R1K b - -|h3h2 h1h2 f3h5 e6h3 d2f1 h2g1 h5h3
2296|D7|f1e2|5r2/1k6/1p1P1P2/p1P5/8/4p3/PP2Qp2/2K5 b - -|f8f6 e2f1 e3e2 f1g2 b7a7 g2g7 a7a6
2296|iq|f1e1|r1k5/PR2b1p1/R5p1/3B3r/3Pp3/5p2/2P2P2/4K3 b - -|e7g5 a6c6 c8b7 c6g6 b7a7
2296|q3|h4h2|8/5p2/6p1/6pk/R7/1P1K1P2/1P5r/8 w - -|a4a8 h5h4 a8h8 h4g3 h8h2 g3h2 b3b4 f7f5 b4b5 h2g2 b5b6
2296||h8g8|2kr2r1/pp2q3/2p1p3/2P2p1b/3P1Q1p/2PB3P/PR6/5KR1 w - -|g1g8 d8g8 d3a6 h5e2 a6e2
2297|1|f2e2|8/8/8/2p5/1p1k4/pP6/P1P1K3/8 b - -|d4c3 e2d1 c3b2 d1d2 b2a2 d2c1 a2a1 c2c4 b4c3 c1c2 a1a2
2297|3|e7g7|r7/p5r1/R3p3/3pk1Pp/2p5/2P3K1/8/5R2 w - -|f1e1 e5f5 a6e6 g7g5 g3f3 g5g3 f3g3
2297|M|e5e7|6kr/pppQq2p/2n3pB/8/3pN3/2b5/P4PPP/R5K1 w - -|d7d5 e7e6 d5e6
2297|cfr|g8g7|2r5/1p1b1qrk/p2bp1R1/3p2QP/3P1P2/P1B1P3/1P3K2/7R w - -|g5h6 h7g8 g6g7 f7g7 h1g1 g7g1 f2g1
2297|h|e4e5|r2q3k/pp4p1/8/2pPQ1bP/5rB1/8/PP3P2/1K1R3R b - -|f4g4 h5h6 d8f6 h6g7 h8g7
2297|p|d1d2|2bqr1k1/1p3ppp/2n5/1p6/r2p1Q2/1N3BP1/PP1RPP1P/R5K1 b - -|g7g5 f3c6 g5f4
2297|zD3|e8e5|8/6p1/p4pk1/P1R1r2p/7P/5KP1/5P2/8 w - -|c5e5 f6e5 f3e4 g6f6 e4d5 f6f5 f2f3
2298|Ms|d4b5|4rk1r/1p3p2/p2P1p2/qNKn3p/4N3/3B2P1/1PQ2P1P/2R4R b - -|a5b4 c5d5 e8e5
2298|f|g3h3|7k/7p/pq3p2/5P2/4Q3/1P2R2r/P4K2/8 w - -|e4a8 h8g7 a8g2 g7h6 g2h3
2298|xq|e8d8|3r3k/5p2/p5pP/1p4Q1/2nq4/8/P2N1P2/3R2K1 w - -|d2f1 d8d5 g5d5 d4d5 d1d5
2299|Mdr|f2f3|r4k2/pp2p2p/2p3q1/4b3/5pbQ/1BNP1P2/PPP5/R1B2RK1 b - -|g4f3 g1f2 g6g2 f2e1 e5c3 b2c3 g2e2
2299|m|b7f3|2r2r2/p3p1k1/1p4pp/2p2p2/1P1n3Q/P2P1qP1/4PP1P/4RRK1 w - -|h4e7 f8f7 e2f3
2300|5|h4g6|8/1p4k1/6n1/1PPK4/8/8/8/8 w - -|d5d6 g7f6 c5c6 b7c6 b5b6 g6e5 b6b7
2300|dh|f5g6|5r2/p6R/1pp2kqQ/6p1/8/1P2P3/Pn1P1r1P/7K w - -|h6f8 f6e6 h7e7 e6d6 e7f7
2300|pq|c3d5|rnbq4/p3pkbQ/1p3ppn/3N4/1PP5/3p4/PB1P1PPP/R3KB1R b KQ -|b8d7 f1d3 d7f8 h7g7 f7g7
2300|qD|f4f6|2r3k1/p2N2p1/1p3R1p/1Q1pp2q/3P4/1Pr3P1/P3RPK1/8 b - -|c3c1 b5d5 g8h8 f6h6 h5h6
2300|vD|e5e4|r1r5/2nk1p2/pQ1p3p/2pP2p1/1P2qpP1/7P/PP2N3/1K1RR3 w - -|b1a1 c7d5 b6b7 c8c7 b7a8
2300|zD1|f6g5|8/6p1/p2k4/1p4p1/1P2K1P1/P7/8/8 w - -|e4f5 d6e7 f5g6 e7f8 g6g5 f8f7 g5f5 g7g6 f5e5
2300|zq1|h6h5|8/8/p1k3p1/Pp1pKp1p/1P3P2/6P1/7P/8 w - -|h2h3 c6d7 e5d5
2301|D3|d5d7|8/2kR2pp/1r3p2/2K5/2P5/4P1P1/8/8 b - -|c7d7 c5b6 d7c8 b6c5 h7h5
2301|D|a3d6|2r1r1k1/pbqp1ppp/1p1Bp3/4P3/3n2P1/3Q4/PPP2P1P/2KR1BR1 b - -|c7c2 d3c2 c8c2 c1b1 e8c8
2301|P4|b5f1|8/1p6/1P1K2p1/p3P1k1/3p4/6p1/8/5B2 b - -|d4d3 e5e6 d3d2 f1e2 g3g2 e6e7 g2g1q e7e8q g1b6
2301|c|d8e8|4rk2/5p1p/2qp2p1/p4P2/4P3/3QB3/Pb4PP/5RK1 w - -|f5g6 h7g6 d3b3 c6d7 b3b2
2301|dcs|g1g2|5r1k/ppp2rp1/3pR3/3P1n2/5Pqp/2PQ2P1/PBP3KP/R7 b - -|h4g3 h2g3 f5h4 g2f2 f7f4 g3f4 f8f4
2301|f|f4f7|r1b2B2/ppq1nQ1p/3k4/1B1pp3/4n3/2P5/P1P2PPP/R3K2R b KQ -|c7c3 e1f1 c3a1 f1e2 c8g4
2302|1|d3c4|8/7p/3k3P/p3pp2/P1K5/2P1P3/8/8 b - -|d6c6 c4b3 c6c5 c3c4 f5f4 e3f4 e5f4 b3c3 f4f3
2302|2fs|d5f6|3r1rk1/1pp3pp/p1b1pn1q/4P1N1/6BP/2PQ2P1/P7/1R2K1R1 w - -|g4e6 g8h8 d3d8 f8d8 g5f7 h8g8 f7h6
2302|Mv|c6e5|r1bq1bnr/1ppp1Q1p/p2k4/4n1p1/2B2p1P/2N5/PPPP2P1/R1B1K2R w KQ -|f7d5 d6e7 d5e5
2302|f|d7d3|4r2k/p5pp/2b1r3/4pq2/8/2PQRN2/PP3PPP/3R2K1 b - -|f5d3 d1d3 e5e4 d3d1 e4f3 e3e6 e8e6
2302|mf|b7e4|2r1rbk1/5p1p/p2P4/5N2/1p1BbP2/6P1/2q3BP/4RQ1K w - -|f5e7 f8e7 g2e4
2302|p|b1b8|1R2r3/4pp1p/p1k3p1/2ppB3/5P2/2P4P/P5P1/6K1 b - -|e8b8 e5b8 c6b7 b8e5 f7f6 e5f6 e7f6
2302|q3|h3h4|8/3k2p1/1r3p1p/4p3/1PR1P1PP/6K1/8/8 b - -|b6c6 c4c6 d7c6 g4g5 h6h5 g5f6 g7f6
2303|mq|d4e6|rn2r3/1ppk2pp/p2bNn2/3p4/8/2PB4/PP3PPP/R1B1R1K1 b - -|g7g6 c1g5 e8e6 e1e6 d7e6
2303|vq|g7f6|6R1/2r1k3/3qpb1p/P5p1/3p4/5QP1/5PPK/8 w - -|f3a8 d6d5 a8f8 e7d7 f8f6
2303||f2f1q|8/1p3k2/1P3Bp1/p1P3P1/2K5/P6B/8/3r1q2 w - -|h3f1 d1f1 c5c6 f1c1 f6c3 b7c6 b6b7 c1b1 c3b4
2304|D5|b2d1|8/8/6p1/7p/4kP1P/4p3/6K1/3N4 b - -|e3e2 d1c3 e4e3 c3e2 e3e2 g2g3 e2e3
2304|Md|d6d5|8/pBP3q1/1pR1b3/3k1p2/3P2p1/P2KP1P1/r7/8 w - -|c6b6
2304|ivr3|g6g7|7r/4k1P1/p4p2/1p2pP1P/8/P6K/1P6/5R2 b - -|h8h5 h3g4 h5g5 g4f3 g5f5 f3e4 f5g5
2304|mf|f3a8|Q4rk1/2p2pbp/p2q2p1/1p2n1B1/6P1/1NP4P/PP3P2/3RR1K1 b - -|f8a8 d1d6 e5f3 g1f1 c7d6 g5e3 f3e1
2304|x|a8a7|6k1/r4pp1/pp1qbn1p/8/1r1p4/Q3PB2/P3NPPP/2RR2K1 w - -|e2d4 b4d4 a3d6 d4d6 d1d6
2305|4|d4d3|8/5p2/1p2b1p1/1P5p/Pk5P/3K2P1/8/3B4 b - -|e6g4 d1g4 h5g4
2305|MU|f4e5|r3k2r/pR4Rp/2p1b3/2PpBp2/3Pn2b/2q1P2P/P2N1P2/3QKB2 b kq -|h4f2 e1e2 c3e3
2305|gvas|f3e1|1k6/1pp4p/p4p2/5Qp1/3Pn3/P1Pq4/P2Br1PP/3RN1K1 b - -|d3d2 d1d2 e2e1 f5f1 e1f1 g1f1 e4d2
2305||g1h2|5rk1/1pp3p1/3p2q1/p2Pp3/2P1Nr2/P3QP1R/1P5K/5R2 b - -|f4e4 e3d3 g6f5 f3e4 f5f1 d3f1 f8f1
2306|ir|e5g7|r4kr1/3R2bQ/p1q1p3/1p3p2/4N3/8/PPP3PP/7K w - -|e4f6 c6d7 h7g8 f8e7 g8g7
2306||a7d4|r4rk1/1pp3pp/p2p1qn1/P3n3/1P1b2b1/2P2PP1/1B4BP/RN1Q1RK1 w - -|c3d4 e5f3 g2f3 g4f3 d1b3 f6f7 f1f3 f7b3 f3b3
2307|2ia|d8d5|5rk1/pp2pp1p/2q3p1/3Q1b2/8/2b1B2P/PP3PP1/2KR1B1R b - -|c3d2 c1d2 c6d5
2307|Md|g1h3|rn3rk1/ppP2ppp/8/5b1Q/2B1n3/2P4N/PPP2qPP/R1BK3R b - -|e4c3 b2c3 f5c2
2307|Mx|d7h3|2kr3r/Qpp1bp2/3p3p/3P2p1/2B1Pn2/5nNq/PP3P1P/R1B1R2K w - -|a7a8 c8d7 c4b5 c7c6 b5c6 b7c6 a8c6
2307|M|f3f4|1RQ5/6pk/p3p2p/3pN3/3P1K2/1p2P1P1/4bP1P/5q2 b - -|g7g5
2307|P1|h4h3|8/1p6/1P6/P3k3/8/3pK2p/3P4/8 w - -|a5a6 h3h2 a6b7 h2h1q b7b8q
2307|adfs|g7g6|8/2qnbp2/p1r3kp/4p3/1PNpP1P1/P2P1N2/2R1K3/2R5 w - -|c4e5 d7e5 c2c6 e5c6 c1c6 c7c6 f3e5 g6f6 e5c6
2307|pD|g4g5|r7/2k2N2/1p2p3/1P2P1P1/2Pn1K2/5P2/8/3B4 b - -|a8a1 f7h6 a1d1 g5g6 d1g1 h6g4 d4f5
2307|z|e7d6|8/6k1/3K4/6p1/5nP1/8/4p3/4R3 b - -|g7f6 d6d7 f6e5 d7e7 f4d5
2308|MvaPrs|g7g2|k3r2r/8/B1n2p2/P2q4/3n4/8/1Q1N1PRp/R6K b - -|d5g2 h1g2 h2h1q a1h1 e8g8 g2f1 h8h1
2308|Mvs|a8c8|2r2rk1/ppR2p1p/2b1p1pP/3p2P1/5Q2/4P2B/1q3P2/5RK1 w - -|f4f7 f8f7 c7c8 c6e8 c8e8 f7f8 h3e6 g8h8 e8f8
2308|Mvs|d4f5|2r1k2r/Q2n1ppp/3b4/5N2/6nq/4P2P/PP3PP1/RNB2RK1 b k -|h4f2 f1f2 c8c1 f2f1 d6h2 g1h1 c1f1
2308|fr|a5a6|8/8/P7/1Rn2p1p/1p1k1P1P/1P1p4/3K4/8 b - -|c5e4 d2c1 d3d2 c1d1 e4c3 d1d2 c3b5
2308|f|h2h4|r5k1/ppp1n1pp/4p3/8/2P1q2P/3nB3/PP2Q1P1/R5KR b - -|e7f5 a1f1 f5g3 e2f3 e4f3 f1f3 g3h1
2308|h5|e4d2|8/8/p6P/1p6/1P6/P1np4/2kN1K2/8 b - -|c2d2 h6h7 d2c2 h7h8q d3d2
2308|hD|d4e6|4k2r/rbq2ppp/p3N3/2b1P3/4pP2/3QB3/PRP4P/1R4K1 b k -|f7e6 d3c3 c5e3 c3e3 b7c8
2309|M|e7d5|2kr1b1r/pp1n2p1/2p3pp/3n4/1P1qPBPP/P7/2Q2P2/R3KB1R w KQ -|c2c6 d5c7 c6c7
2309|ecs|e4d4|8/B1p2p1k/6pp/p3QB2/P1PK1P1b/3P3P/8/7q b - -|h4f6 e5f6 h1a1 d4e3 a1f6
2309|evqD|g4g3|2b2r2/r3q1pQ/p3pkB1/1p6/3P4/2P2Pp1/PP4PP/R5K1 w - -|g6h5 g3h2 g1h1 e7d8 h7g6 f6e7 g6g7 e7d6 g7a7
2310|p|d6d5|r4r2/ppp2pkB/2n1p2b/3p2NR/3PNq2/2P5/PPQ2PP1/1K6 w - -|g2g3 f4g4 h5h4 g4h4 g3h4
2311|Dr|g5g4|r2k2nr/p3b1p1/1p2p1qp/3p4/Q1P3p1/5PB1/PP3P1P/2KR3R w - -|a4c6 e7g5 f3f4 a8c8 d1d5 e6d5 c6g6
2311|acs|f7g6|3r1r2/1p4kp/6p1/p4b2/2P1p3/6Q1/PP1qBP2/K5RR w - -|g3e5 g7g8 h1h7 g8h7 g1h1 d2h6 e5e7 h7g8 h1h6
2311|cq|f1e2|2r3k1/pb3pp1/1p2p2p/4P3/8/P1R1RN2/1P2KPPP/3r4 b - -|c8d8 e3d3 d1d3 c3d3 b7a6
2311|vas|b5a5|5r1k/6pp/8/R2Q4/8/2q3P1/P3rP1P/5RK1 b - -|e2f2 f1f2 c3e1 g1g2 f8f2 g2h3 e1f1 h3h4 f2h2
2312|Mcfs|g5g3|r1b2rnk/pp1p2pp/2p2P2/8/1bB2N2/1P2R1q1/PBP2PPP/R5K1 w - -|f6g7 g3g7 f4g6 h7g6 e3h3 g8h6 h3h6
2313|MO|g2g4|6k1/3R1p2/3N2pp/8/5pP1/5B1P/5b1K/5r2 b - g3|f4g3 h2g2 f1g1
2313|Mas|a5b3|r4r2/p4p1k/1p1p3p/2pPp3/2b1P3/PnPq1PR1/5B1P/R1Q4K w - -|c1h6 h7h6 g3h3 h6g5 a1g1 g5f4 g1g4
2313|Ms|c4c5|8/8/b1pb4/P1P2pp1/1P1Bp1k1/4K1P1/3N1P2/8 b - -|d6f4 g3f4 g5f4
2313|e|d4d5|1r5k/6p1/8/3P4/1pQ2qPP/pP6/P1P5/1K5R b - -|f4f6 b1c1 f6a1 c1d2 a1h1
2313|fh|c6d7|5k2/p2Q1prp/b7/8/4P3/2N5/PqP2PPP/R3K2R b KQ -|b2c3 e1d1 c3a1 d1d2 a1f6
2313|q1|f5f6|4k3/p7/4PP2/1pp5/4P3/1P6/6K1/8 b - -|a7a5 g2f2 a5a4 f2e3 a4a3
2314|Mas|f8g7|2Q5/ppp1rnk1/5R1p/4p3/4P3/2P1q2P/b5P1/5R1K w - -|f6g6 g7g6 c8g8 g6h5 g8g4
2314|Ma|e6f5|2r4r/5pb1/pR5p/P2pPkp1/b7/3R1NP1/5PP1/6K1 w - -|g3g4 f5g4 d3d4 g4h5 g2g4
2314|Mr|c8d6|8/2p3p1/1bpn2Pk/2Bp3P/P2P2K1/5P2/8/8 w - -|c5a3 b6d4 a3c1 d4e3 c1e3
2314|kPs|c5d4|4r1k1/6p1/p5qp/3P4/2PQ4/P2p3P/1P4P1/5RK1 b - -|e8e2 f1f2 d3d2 f2e2 g6b1 g1h2 d2d1q d4d1 b1d1
2314|s3|h7h8|2r2k1R/8/5pR1/8/8/4prP1/7P/1K6 b - -|f8f7 h8c8 e3e2
2314|xc|d3f3|1r2r3/6k1/3p2p1/p1pP1b1p/1qBbNP2/1P3QPP/4R1K1/4R3 b - -|f5e4 e2e4 b4e1 e4e1 e8e1
2315|D5|h6g8|6N1/4k3/5p2/2n2K2/4p1PP/8/8/8 b - -|e7f7 g8f6 e4e3 f6h7 c5e6
2315|q|a7c7|5rk1/2Q1bppp/2n1pn2/6B1/2q5/8/PP3PPP/RN3RK1 b - -|f6d5 c7g3 c6d4 b1c3 d5c3
2315|zqD1|g6g5|8/8/1p1k1p1p/pP4p1/P2K1PPP/8/8/8 w - -|f4g5 f6g5 h4h5 d6e6 d4e4 e6e7 e4e5
2316|Mr|f6e5|r1b1k1nr/ppp3pp/2np4/2bQq3/2B5/8/PPPP2PP/RNB2R1K w kq -|f1f8 e8d7 d5f7 c6e7 f7e8
2316|c|d2e4|3r4/p7/1p4pk/6qp/4Np1n/P1Q1N2P/2P1RPP1/6K1 b - -|d8d1 e2e1 h4f3 g1h1 d1e1 c3e1 f3e1
2316|f6|e4f4|8/8/4p3/p3qp2/P2p1k2/8/5PP1/1Q4K1 w - -|g2g3 f4f3 b1d3 f3g4 d3d1 g4g5 f2f4 g5f6 f4e5
2316|v|g6g5|5r1r/6k1/2q2p2/p1p1nRp1/P1Pp4/6QP/2B3P1/3R3K w - -|f5e5 f6e5 g3g5 g7f7 d1f1 f7e8 g5e5
2317|D5|d6f5|8/8/8/p4N2/P1K4p/4kp1P/8/8 b - -|e3f4 c4d4 f4f5 d4e3 f3f2
2317|Md|f6f5|r6r/p3p2p/2P1b3/1p3k1B/2pB3p/6P1/P2b1P1P/4R1K1 w - -|e1e5 f5f6 e5b5
2317|M|d5f4|1k6/1p5R/p3Npp1/8/5n2/6rP/3r4/1R5K w - -|h7b7 b8c8 b7c7
2317|kcq|b2b3|1r3r1k/p1p1b1p1/2n4p/3p4/6q1/1PP2N2/P1QB1PPP/R3R1K1 b - -|f8f3 c2d1 b8f8 e1e3 f3f4 d1g4 f4g4
2318|Ds4|d2c3|8/2b5/4k1p1/1p1p1p1p/1B1P1P1P/P1K3P1/8/8 b - -|g6g5 h4g5 c7f4 g3f4 h5h4
2318|q|d3d4|6k1/p4qp1/3pbr1p/1pp1p3/3PP3/P1P1P1Q1/1PB3PP/R5K1 b - -|e6c4 h2h3 f6f1 a1f1 f7f1 g1h2 f1e2
2318|r|h4g5|5r2/5pk1/p3rR1p/1p1p2P1/1P1Pp3/P3q3/2B3Q1/5R1K b - -|h6g5 g2f2 e3h3 h1g1 h3g4 f2g2 g4g2 g1g2 e6f6
2319|M|c4c5|3r4/6p1/2Q5/2K3k1/1N2p2R/P3P3/3qb3/7R b - -|d2e3
2320|MrsO|c1d2|2r3k1/3Q1pbp/p5p1/2q1BpNn/5P2/8/P2K2PP/3R3R b - -|c5f2 d2d3 h5f4 e5f4 c8c3
2321|Ms|e7e6|2rr1bq1/5R2/p2pk3/1p4pQ/8/P1P4N/1P3PP1/6K1 w - -|h3f4 g5f4 h5f5
2321|f|f1c1|2r3k1/R5bp/6p1/1b3p2/P4P2/1P1PB1P1/7P/2R3K1 b - -|c8c1 e3c1 g7d4 g1g2 b5c6 g2f1 d4a7
2322|Mks|c6c5|r2qr1k1/1p5p/5RpB/p1pp4/3Q4/2N5/PPb2KPP/8 w - -|f6g6 h7g6 d4g7
2322|M|c6b4|rbb3k1/1pq1rp2/4pRn1/1p1p2PQ/1n1P4/1P1B4/PBP3P1/5RK1 w - -|f6g6 f7g6 h5g6 e7g7 g6e8
2322|M|e8f8|rn3k1r/pp3pp1/2p5/6p1/2Q5/8/PqP2PPP/4RK1R w - -|c4c5 f8g8 e1e8 g8h7 c5f5 g7g6 f5h3 h7g7 h3h8
2322|M|h5g4|8/6bp/3Q4/6p1/2B3k1/8/3P1PKP/q3r3 w - -|f2f3 g4h4 d6g3 h4h5 c4f7 h5h6 g3h3
2322|P3|e2e8|4R3/8/8/3P4/2K5/k5r1/1p6/8 b - -|g3g4 c4c5 b2b1q e8a8 g4a4 a8a4 a3a4
2322|Pq1|f4e5|8/6pp/2p5/4K1P1/1P6/2k5/5P2/8 b - -|c3b4 f2f4 g7g6 e5f6 c6c5 f6g7 c5c4 g7h7 c4c3 h7g6 c3c2 f4f5 c2c1q
2322||a2a3|7Q/1b6/pk1qp2p/5rp1/3P4/P3PpP1/1P5P/2R2RK1 b - -|f3f2 f1f2 d6d5 e3e4 d5e4 h8d8 b6a7 d4d5 f5d5
2323|Mads|f6g5|r2q1r2/pppbb1pk/1nn1p3/4P1p1/3P3P/P1N5/1P3PP1/R1BQK2R w KQ -|h4g5 h7g8 h1h8 g8h8 d1h5 h8g8 g5g6 f8f5 h5h7 g8f8 h7h8
2323|MasO|a1e1|2kr4/Qpp1qp1p/5p2/8/1b1r4/2N5/PP3PPP/4RK1R b - -|e7e1 f1e1 d8e8 e1f1 d4d1 c3d1 e8e1
2323|P1|g2h2|8/8/7p/p1K2p2/PP3Pp1/6P1/7k/8 w - -|b4a5 h6h5 a5a6 h5h4 a6a7 h4g3 a7a8q g3g2 a8h8
2323||a3a7|4r3/R1b5/6qk/8/1PPQp3/5pP1/P4P2/4R1K1 b - -|c7g3 a7g7 g6g7 d4g7 h6g7 f2g3 e4e3
2324|Mrs|g5f6|r2q1r2/8/1p2pb1k/p1pp3b/3PBP1B/2P1P3/PP4QP/6RK w - -|g2g7 f6g7 h4g5 d8g5 f4g5
2324|Ms|d8d7|8/p2r2r1/bp3R1p/3R4/6k1/6P1/PP3P1P/4K3 w - -|f2f3 g4h3 e1f2 d7d5 f6h6 d5h5 h6h5
2324|Mvs|f6f5|2k3nr/pp1rpQ2/2p4p/5p2/1q1bbB2/6PB/P6P/2R2K2 w - -|f7e8 d7d8 h3f5 e4f5 c1c6 b7c6 e8c6
2324|kq|f8g7|r1bqk2r/ppp1ppbp/6p1/4n3/8/1B6/PPPP2PP/RNBQ1RK1 w kq -|d2d4 c8g4 d1d2 e5c6 b3f7
2324|q1|h6h7|8/7P/6k1/1p2p3/8/3P4/8/5K2 b - -|g6h7 f1e2 h7g6 d3d4 e5e4 e2e3 g6f5 d4d5 f5e5 d5d6 e5d6
2324|vfs|d4d3|rnbq1b1r/pp3Qp1/1kp2n1p/8/1P2PB2/N2p4/P1P3PP/R4RK1 w - -|f4c7 d8c7 a3c4 b6a6 f7c7
2325|Ms|h2h3|r1bqk2r/pp2nppp/2pp4/8/5Pn1/2P1PNKP/PP2B1P1/RNBQ3R b kq -|e7f5 g3g4 h7h5
2325|h|c1b2|r3n2k/p1p4p/1p1p2p1/5NP1/2P1Q2P/8/PK1B1q2/4R3 b - -|f2d2 b2b3 g6f5 e4f5 e8g7
2325|z1|d4d5|8/8/8/1k1P2p1/4ppP1/2K4P/5P2/8 b - -|b5c5 d5d6 c5d6 c3d4 e4e3 f2e3 f4f3 d4d3 d6e5 e3e4 e5f4 e4e5 f4g3 e5e6 f3f2 d3e2 g3g2
2326|MO|h8g8|rn4r1/ppp3Bp/1bbp1R2/6Pk/4R3/2P5/PP1N3P/7K w - -|f6h6 h5g5 h2h4 g5f5 h6f6
2326|g|b3c2|5r2/4qrk1/2b4R/1p5p/5B2/2P2P2/P1Q3P1/5B1K b - -|c6e4 c2e4 e7e4 f3e4 f7f4 h6b6 f4f1
2327|D5|h3g5|8/4kP2/3NP1p1/3K2np/1p6/8/1P6/8 w - -|d6c8 e7f8 d5e5
2327|Mac|e5f4|4rkr1/3R1bpR/2p2p2/5Q2/4Np2/pPP1q1P1/P1K3P1/8 w - -|d7f7 f8f7 f5f6
2327|pk|c8d7|r3k2r/pp1b1ppp/2n1p3/1Bp5/1q2P3/2N2P2/P2B2PP/2Q1K2R w Kkq -|c3d5 b4d4 d2c3 e6d5 c3d4
2328|3|e3e6|8/5pk1/p2Rr1p1/1p5p/7P/1P3PK1/P1P5/8 w - -|d6e6 f7e6 c2c4 b5c4 b3c4
2328|Ms|h1e1|B5k1/p4pp1/4qn2/7p/N1P2P2/1P1p1KPP/Pb1Pr3/R2QR3 b - -|e6g4 h3g4 h5g4
2328|M|g2f3|6k1/pp4pp/2b5/3p4/3Pp1qn/4PPN1/PP2QP1P/2R1R1K1 b - -|g4h3 e2f1 h4f3 g1h1 h3h2
2328|acf|e7d6|5r2/1bq4Q/p2kpr2/1p1n1pN1/5Pn1/8/PP4PP/3RRBK1 w - -|e1e6 f6e6 h7c7 d6c7 g5e6 c7d7 e6f8
2328|xfs|c6a6|1k1r4/1p1r2pp/Q4pq1/P3pR2/8/1R2N3/1P6/1K6 b - -|g6g1 a6f1 d7d1 e3d1 d8d1 f1d1 g1d1
2328|zD1|d2e2|8/8/5p1p/8/4k1PP/8/4K3/8 b - -|e4f4 g4g5 h6g5 h4g5 f4g5 e2f3 g5f5
2328||d2f3|q4rk1/p4pbp/5pb1/4n3/3N4/4PNP1/PP3P1P/R2QR1K1 b - -|g6h5 e3e4 f8d8 d1b3 h5f3 d4f3 d8d3 f3e5 d3b3 a2b3 f6e5
2329|dfD|f3h1|2r1kb2/3p3Q/1p2p1p1/p4pq1/8/2PB2P1/PP3P2/1K1R3b w - -|d3b5 h1e4 b1a1 g5e7 b5d7 e8d8 d7e6 d8c7 d1d7 c7b8 d7e7
2329|e4|f4e5|8/6Bp/3k4/3pbP2/1p6/1P1K3P/8/8 w - -|g7f8 d6d7 f8b4
2329|ms|f5e3|2rr2k1/pp4pp/5p2/2b5/4N3/P3n3/1PR2KPP/R2B4 w - -|c2c5 c8c5 d1b3 g8f8 e4c5
2329|z1|h6h5|8/8/6p1/4k2p/4p1PP/4P3/5K2/8 w - -|f2g3 e5f6 g4h5
2330|M|b5b6|2rr2k1/5ppp/pK6/2nbp3/1B6/2P2P1P/P3N1P1/R4B1R b - -|c8b8 b6a5 b8b5
2331||g1a1|1k6/1b4p1/PP6/7p/5p1P/3R4/3K3n/r7 w - -|d3d8 b7c8 b6b7 h2f1 d2c2 f1e3 c2b2 e3c4 b2a1
2332|MdU|e1e3|5rr1/p3k3/8/2N1pn2/1PP4p/3PRK2/P2R2PP/8 b - -|f5g3
2332|Mq3|h4h5|3r2r1/6P1/7p/p6k/P4R2/3p4/8/6RK w - -|f4f5 h5h4 f5f2 d3d2 f2h2
2332|M|e3e4|r3k2r/pp1b1ppp/8/3Pp1q1/1nP1K3/P7/1P2B1PP/RNBQ2NR b kq -|g5f5 e4e3 f5f4
2332|f|g5e3|3b1rk1/1p1q1pp1/p2p1nnp/4p3/2P5/P2BBQ2/2P2PPP/2R1R2K b - -|e5e4 d3e4 g6h4 f3d1 f6e4
2332|zD1|e3e4|8/8/8/p1p2k1p/Pp2P2P/1P1K4/8/8 b - -|f5f4 d3c4 f4e4 c4c5 e4d3
2333|pqD|d3a3|8/8/1p6/4p3/P2b1p1p/R4P1P/2k1K1P1/8 b - -|d4c3 a3a2 c2b3 e2d3 b3a2 d3c3 a2a3 a4a5 b6a5
2334|M|e8e7|3r3k/pp2rP1p/8/2B5/8/7P/P4nK1/8 w - -|c5d4 e7e5 d4e5
2334|M|f4e6|2knR3/ppb3r1/4N3/3Q1pqP/3p4/P2P1K1P/1PB2P2/R1B5 b - -|g5h5
2334|z1|e6e7|8/4k3/6p1/4P2p/3K3P/8/8/8 w - -|d4d5 g6g5 h4g5 h5h4 d5e4 e7e6 g5g6 h4h3 e4f3 h3h2 f3g2 h2h1q g2h1
2334||d5d3|5rk1/pp3pp1/2p4p/4PP1P/2P5/3rbN2/PP4R1/R3K3 w Q -|e1e2 f8d8 f3e1 d3d2 e2e3 d2g2 e1g2
2335|MU|c7e7|4nr1Q/4r3/2qpkPp1/p3p1P1/1p2P3/4B3/PPP5/1K6 w - -|h8h3 e6f7 h3h7 e8g7 h7g7 f7e6 g7e7
2335|Mads|d4e2|4Q3/5Np1/5bkp/3Pp3/4Pq2/1q4NP/4nPPK/8 w - -|f7g5 g6g5 e8h5
2335|Mvs|f1c1|N4Q2/1p5k/4Bnpp/p3p3/5p1q/P4r1P/1P3P1K/R1R5 b - -|f3h3 e6h3 f6g4 h2h1 h4h3 h1g1 h3h2 g1f1 h2f2
2335|c|a6c6|6rk/5pqp/2Rpbpr1/1pb5/4P3/2PP1Q1P/3N1PP1/4RBK1 b - -|g6g3 f3g3 g7g3 c6c5 g3f4 c5b5 f4d2
2335|if|c8c7|6k1/2rQ1pp1/p3p2p/1p2q3/1Bn5/P3P1P1/5P1P/3R2K1 w - -|d7d8 g8h7 b4d6 c4d6 d8c7
2336|r|e8f8|r2q1rk1/pp1n4/7p/3pPQp1/2p5/2P3PP/PP2R1P1/R5K1 w - -|f5g6 g8h8 g6h6 h8g8 h6g6
2337|Ms|f3e5|r3k2r/pp2bppp/1q1p4/3PN2b/8/7P/PPQN1PP1/R3KB1R b KQkq -|b6e3 f2e3 e7h4 g2g3 h4g3
2338|M|b6a5|1Q6/p7/2p1p3/k7/2n5/2P4q/P3KP2/8 w - -|b8a7 a5b5 a2a4
2338|keqs|d6d5|2kr3r/pp2b3/2p1Pn1p/3p1p2/2NR1B2/P7/1PP3PP/2K4R w - -|c4b6 a7b6 d4a4 e7d6 f4d6 d8d6 a4a8 c8c7 a8h8
2338|p|b2b4|1rbqr1k1/p4pp1/2pb1n1p/3p4/1P5B/P1NB1Q2/2P2PPP/1R3RK1 b - -|g7g5 h4g3 c8g4 g3d6 g4f3
2339|Mvars|b6a6|7r/pp6/k1p5/4Rp2/8/2P1Q3/PPK5/7q w - -|e5a5 a6a5 e3a7 a5b5 a2a4 b5c4 a7d4
2339|vc|a6a5|r4nk1/1bp2r1n/1p1p1p2/p1q1pN1P/P3Pb2/1QNP1P2/1P2K1B1/R6R w - -|f5e7 g8h8 b3f7 c5e3 e2f1 e3d3 c3e2
2340|Mads|g8h7|r1bqnr2/1p2b1pk/p3p3/3pB1p1/2pP3P/2P1P3/PP3PP1/R2QK2R w KQ -|h4g5 h7g8 h1h8 g8h8 d1h5 h8g8 g5g6 e8f6 e5f6 f8f6 h5h7 g8f8 h7h8
2340|Ms|f6d5|r2k1b2/pp1n1Qp1/2pP2p1/3n1q2/8/2N1B3/PPP2P2/2K1R3 w - -|e3b6 a7b6 f7e8
2340|e|b3d5|4R3/1pp2rkp/p1n5/P2Q2p1/3P1B1b/2P2KPq/1P6/R4N2 b - -|h3h1 f3e2 h1d5
2340|iD|d1d3|6k1/5ppp/5n2/pN6/PbQ1pP2/1P1qB2P/6PK/8 w - -|c4c8 b4f8 e3c5 f6d7 c5d6 h7h5 c8d7 h5h4 f4f5
2340|mc|f3g4|r3kb1r/pp1nppp1/2p5/7p/6P1/2NP3q/PPP1B2N/R1BQ1RK1 b kq -|h3g3 g1h1 h5g4 f1f2 g3f2
2340|q1|g5f4|8/6K1/p2p4/1pp5/1P1pPk2/P2P4/2P5/8 w - -|b4c5 d6c5 g7f6 f4e3 e4e5 e3d2 e5e6
2341|D7|f7f6|5k2/R7/5p2/4pqp1/6Rp/7P/6PK/8 w - -|g4b4 f5c8 b4b7
2341|M2r|d1c1|r1b5/pp1kbQ1p/8/3Pp3/4q3/P7/1n1BNPPP/R1K2B1R b - -|b2d3 c1c2 d3b4 c2d1 e4c2 d1e1 b4d3
2342|7|d1a1|8/P5pk/8/5p2/2R4p/1P3P1P/6PK/q7 w - -|c4h4 h7g6 h4a4 a1e5 f3f4
2342|M2as|b8a8|k2r1b1r/1ppbnppp/3p1q2/1P2n3/3NP3/1B2B3/1PP2PPP/3Q1RK1 w - -|d1a1 a8b8 a1a7 b8a7 d4c6 a7a8 f1a1
2342|M|f8g8|6k1/1ppq1p2/1n2pB2/4P3/r2P4/bKP5/3QN2P/3R4 w - -|d1g1 g8f8 d2h6 f8e8 g1g8 a3f8 g8f8
2342|vc|b2b4|6k1/2R2bp1/4pp1p/3p4/1r1P3P/6Q1/4qPPN/6K1 w - -|h2g4 e2d1 g1h2 d1d4 g4h6 g8h7 h6f7
2344|D|c3a4|8/pp2Qp2/1kp1p1p1/3p4/N2PPq2/7r/PPP2P2/1R3RK1 b - -|b6a5 e7c5 a5a6 c5d6 f4d6
2344|M|c7b6|R1Q5/6p1/1kpb1n1p/8/4q3/1PP1p1P1/1P1r3P/6K1 w - -|c8a6 b6c7 a6a7
2345|Macrs|c8c7|R2r4/2kr1ppp/2n1p3/1q2P3/1P3P2/4Q1P1/7P/2R3K1 w - -|e3a7 b5b7 c1c6 c7c6 a7c5
2345|M|e5e6|3Qb3/4P1pk/p3K3/2pB1P2/p1P1N2r/4R3/8/q7 b - -|h4h6 f5f6 h6f6 e4f6 a1f6
2345|zqD1|b6b5|8/8/p1p1k1p1/1p4P1/PPP1K3/8/8/8 w - -|c4b5 c6b5 a4a5 e6d6 e4d4 d6d7 d4d5
2346|f|g3g5|8/8/6p1/4n1R1/P1pK1k1P/3p4/8/8 b - -|d3d2 g5g1 e5f3 d4c3 f3g1
2347|D5|e5g4|8/1p6/1P5p/2PK1k2/6n1/8/7P/8 w - -|c5c6 b7c6 d5d6
2347|c|d3f5|2k4r/p1prR1pp/1pp1Q3/5qB1/8/8/PPb2PPK/4R3 w - -|e6c6 f5d5 e7e8 d7d8 c6d5
2348|Ms|f3b3|r7/pb2np1p/1p2pNpk/2b1Q3/6PK/1r5P/8/4R3 w - -|f6g8 e7g8 g4g5
2348|Mvacs|e7g5|5nk1/r1q3r1/2p1P2Q/2pP2b1/8/6P1/PB5P/1B3RK1 w - -|h6h8 g8h8 f1f8
2348|v7|f2f3|8/4R1R1/2p2p2/8/2qP1kP1/p1P2P2/6KP/8 b - -|c4a2 g2h3 f4f3 e7e3 f3e3
2348||d7h3|7k/p5p1/1p3b1p/2pBp3/1P2P3/P1Q3Pq/5P2/6K1 w - -|b4c5 b6c5 c3c5 h3d7 c5f8 h8h7 f8g8 h7g6 d5e6 d7e6 g8e6
2349|Mmdr|h2g4|r2nk2r/pp2ppb1/3p2p1/2pPP2p/2P2PN1/2NB3q/PP6/R1BQ1RK1 b kq -|h3g3 g1h1 h5g4
2349|f|h7h6|rnb2rk1/pp3pp1/4p2p/3pq1N1/8/3B4/PPPQ1PPP/R4RK1 w - -|d3h7 g8h8 d2b4 e5g5 b4f8 h8h7 f8c8
2349|gdf|f6d5|2kr1r2/1pp2ppb/p2bp2p/3nN3/1q4P1/1PNP3P/1PP1QP1B/1K1RR3 w - -|e5f7 f8f7 e2e6 f7d7 c3d5
2350|D1|a4a3|8/8/p5k1/8/1K6/p7/1P6/8 w - -|b2a3 g6f5 b4a5 f5e5 a5a6 e5d6 a6b6 d6d7 b6b7
2350|pkqs|f3b7|rn3rk1/pQp2ppp/5n2/b7/2Bq4/P1N4P/1P3PP1/R1B1R1K1 b - -|d4c4 b7a8 b8c6 a8b7 f8b8 b7b8 c6b8
2350|v|a2g2|2bq4/2R1R3/k2p4/2p4p/1pP4P/3P1N2/6r1/2K5 w - -|c7c6 d8b6 c6c8 b6b7 e7b7
2351|Mars|d2e2|2r3k1/6p1/7p/1QN1p3/3rB3/PP1Pq1P1/4R1R1/4K3 b - -|e3c1 e1f2 c8f8 e4f3 f8f3 f2f3 d4f4 g3f4 c1f4
2351|M|e8f8|r1q2k2/ppp2p1R/3p4/2bNP1B1/2B1P3/3P1b2/PP6/n4K2 w - -|h7h8 f8g7 g5f6 g7g6 d5f4
2351|P|g8f8|5k2/2pq1p1p/pp1p1Pp1/3P2P1/b1P1Q3/3B4/6P1/7K w - -|e4h4 f8e8 h4h7 e8d8 d3g6 f7g6 h7g8 d7e8 f6f7 e8g8 f7g8q
2351|c|f5f4|r4rk1/p4qbp/1Pp3p1/8/2Q1pp2/4N3/P4PPP/1R1R2K1 w - -|b6b7 a8b8 d1d7 f7c4 e3c4
2351|kfs|e8g6|6k1/1r4pp/R4pq1/3p1N2/2n3Q1/4PP2/6PP/6K1 w - -|f5h6 g7h6 g4c8 g8g7 c8b7
2351||a1f6|3r2kr/p4pbp/2Q2qp1/2B5/8/8/P1P2PPP/1N2R1K1 w - -|e1e8 g7f8 e8f8 g8g7 c6f6 g7f6 f8d8
2352|M5|c7c5|8/8/8/2p1p3/P1kpPn2/P5Np/2PK4/8 w - -|g3f5 d4d3 f5d6 c4d4 c2c3
2353|Macs|h1h2|r6r/pp3pk1/4p1p1/3pPqP1/2pP2R1/2P4P/PP5K/R5Q1 b - -|h8h3 h2h3 f5f3 g1g3 a8h8 g4h4 h8h4 h3h4 f3h5
2353|MsU|g6f7|r1q2bnr/p2Rnk1p/4N3/4P1Q1/8/7p/PPP2PPP/2K5 w - -|g5h5 f7e6 d7d6
2353|a|a5a6|6k1/5p2/P3pqp1/2P4p/7P/2r3Q1/4rPP1/R4RK1 b - -|c3g3 a6a7 g3g2 g1g2 e2f2 g2g1 f2f1
2353|pq|a3a4|1r4k1/Q1bqnpp1/1p2bp1p/1p1p4/PP1P4/5NP1/2P2PBP/4RRK1 b - -|d7c8 a4b5 b8a8 a7a8 c8a8
2354|1|e2d3|8/8/8/4pk2/3p3P/3K4/6P1/8 b - -|f5g4 g2g3 g4f3 h4h5 e5e4
2354|M|g5h4|8/R7/5p1n/7p/4PB1k/3p4/6PK/1q6 w - -|f4g3 h4g5 a7g7
2354|dcfs|f1e1|6r1/p1p3rk/1p5p/4P2P/4q1b1/8/PB3QP1/R3R1K1 b - -|g4e2 e1e2 g7g2 f2g2 e4e2
2354|evr|f8g8|4n1kr/1p6/8/5Q1P/8/1P6/KP6/3B3q w - -|d1f3 h1g1 f3d5 g8g7 f5e5 g7f8 e5h8
2354|xkr|g1h1|3r1rk1/ppb2ppp/8/2P3q1/8/P1N4P/BBPnQP2/R4R1K b - -|g5f4 f2f3 d2f1 a1f1 d8d2 b2c1 f4h2 e2h2 d2h2 h1g1 h2c2
2355|Ms|h2d6|2R5/pp1k1p1r/1q1bpB2/3p1b2/3P2p1/1P2P3/3NBPP1/2R2K2 w - -|c8d8 b6d8 e2b5
2355|eadP3|h6h2|8/4k3/8/8/4P3/r2pK3/7R/8 b - -|d3d2 e3e2 d2d1q e2d1 a3a1 d1e2 a1a2 e2f3 a2h2
2356|M2as|c6c3|6R1/ppk1p3/4Rb2/q2p1Q2/3r3P/2r5/PPP5/2K5 w - -|g8c8 c7c8 e6c6 c8d8 f5c8
2356|MsU|c8c7|3kr3/1Qr1p1b1/2p1R1p1/3p4/3P4/8/PPPq4/1K2R3 w - -|e6d6 e7d6 b7b8 c7c8 b8d6
2356|P3|h6h8|7R/8/8/4k2P/8/3p4/7r/5K2 b - -|h2h1 f1g2 d3d2 g2h1 d2d1q
2356|ma|f5g6|5r1k/1p3rp1/p2p2qp/2p5/2P2R1P/3P2P1/1P2Q3/5RK1 w - -|f4f7 f8f7 e2e8 h8h7 f1f7
2356|mk|c6d4|r2qr1k1/1pp2b1p/p4pp1/8/3n1b2/P1NB1N1P/1PQ2PP1/R3R1K1 w - -|e1e8 f7e8 f3d4 d8d4 c3e2 d4e5 c2c4 e8f7 c4f4
2356|vds|g7g6|r3k2r/pp1b1p1p/3bp1p1/3p4/3q1P2/2NB2P1/PP1Q1P1P/R3R1K1 w kq -|e1e6 f7e6 d3g6 h7g6 d2d4
2357|Ms|e5d7|2N5/1r1NK1kp/p3B3/1p4p1/3q4/8/6PP/3RR3 b - -|b7d7 e6d7 d4f6 e7e8 f6f8
2357|M|f6e7|rn4kr/4qp1p/p2p3B/1p2p1n1/6Q1/7P/PPP2P2/R3KB1b w Q -|g4c8 e7d8 c8d8
2357|fD|f3g5|r1bqkb1r/ppp3pp/2n2n2/4p1N1/2B1P3/2N5/PP1P2PP/R1BQ1RK1 b kq -|d8d4 g1h1 d4c4 f1f6 g7f6 d1h5 e8d7
2357|h|a8f8|5Qk1/3b1pp1/1R2p2p/p1P1P3/1B3P2/2P3PK/4q2P/8 b - -|g8f8 c5c6 a5b4
2357|i3|e4d5|8/8/5p2/3K1Pk1/r7/8/8/5R2 b - -|a4f4 f1a1 g5f5
2357|m|f6h7|r1b2rk1/4qp1n/p6Q/1pnppP2/8/2P5/P2N2PP/R4RK1 w - -|f5f6 h7f6 h6g5 g8h7 f1f6 e7f6 g5f6
2358|4|e7b4|8/8/4p3/1p2Pp2/1bkP4/4PK2/3B4/8 w - -|d2b4 c4b4 d4d5 b4c5 d5d6
2358|M2as|f8f5|1k4r1/2p5/1p5b/1P1NPrqp/2bP4/5Q1K/2P2R2/R7 w - -|a1a8 b8a8 d5b6 a8a7 f3a3 a7b7 a3a6 b7b8 a6a8
2358|as|a7a6|r3kb1r/1p3ppp/p1n2n2/qN2pP2/2B5/2P1B3/P5PP/R2QK2R w KQkq -|c4f7 e8f7 d1b3 f7e8 b3e6 f8e7 b5d6 e8d8 d6b7
2359|MqD4|e3d2|8/4kbp1/5p1p/3p1K2/3P1P1P/6P1/3B4/8 b - -|f7h5 d2b4 e7f7 g3g4 g7g6
2359|g|d1d2|5rk1/1q4bp/2bPp1p1/2p1B3/8/4nN2/PP1Q2PP/1R3RK1 b - -|e3f1 b1f1 f8f3 f1f3 g7e5
2359|kev|d6e5|6kr/3np2p/r5pQ/p3pP2/3P2P1/2P2q2/PP6/2KR3R w - -|d4e5 d7e5 d1d8 g8f7 d8h8
2359|vdc|b2b6|2r1r3/5kp1/pq2p2p/8/2B1Q3/P4P1P/2P3P1/4R2K w - -|e4f5 f7g8 e1e6
2360|M|d1d7|1rk5/pp1RRBp1/2p5/2N1P3/5nn1/P7/1PP2P1r/6K1 b - -|h2g2 g1f1 g4h2 f1e1 h2f3 e1d1 g2g1
2361|4|e7f6|8/8/4kb2/3p1p1P/3P1B2/3K4/8/8 w - -|h5h6 e6f7 f4e5 f7g6 e5f6 g6f6 d3e3 f6g6 e3f4
2361|Mkrs|g8g7|1r3r2/1b4k1/4p2N/p5pB/2p5/6Q1/Pqp3PP/5R1K w - -|g3g5 g7h7 g5g6 h7h8 h6f7 f8f7 g6h6 f7h7 f1f8 b8f8 h6f8
2361|Ms|f1d1|5R2/pr4pp/1pbB1p1k/5p1P/3P1P2/6Q1/P5PK/3q4 w - -|g3g6 h7g6 f8h8
2361|M|g2f1|6k1/8/p6Q/bppP2p1/4qp2/1P4PP/1P3P1B/5K2 b - -|e4d3 f1g2 f4f3 g2h1 d3f1 h2g1 f1g2
2361|P3|d4d3|8/1P6/6pp/8/1R2pPPP/3k4/r1r2PK1/8 w - -|b4b3 d3d4 b7b8q c2f2 g2g1
2362|MO|h1g2|8/bpp3k1/p2p1p2/3P1pN1/1PP5/P1Q2nR1/6K1/4r3 b - -|e1e2 g2f1 e2f2
2362|M|b5c4|8/r5k1/2Q1p2p/q3N1p1/2KPn3/P7/6P1/R3R3 b - -|a5c3 c4b5 c3b3
2362|e|h8f8|5r2/pp1q2k1/6p1/2p1r1Bn/4N3/P2P1Q2/1P4K1/7R w - -|g5h6 g7h7 h6f8
2362|h|d4d6|2r2rk1/1q1n1pp1/pp1Qpb1p/6N1/1PP5/6P1/PB1RPP1P/3R2K1 b - -|h6g5 d6d7 b7d7 d2d7 f6b2
2362|s|g3g7|r1bqk2r/pp3pQp/2nb1n2/2p1N3/2Bpp3/1P2P3/PBPP1PPP/RN2K2R b KQkq -|c6e5 g7h8 d6f8 e3d4 e5g6
2363|2dfrs|g2g4|rn1qr1k1/pp2bppp/2p2n2/3pN1Bb/3P2P1/2NB1P2/PPPQ3P/R3K2R b KQ -|f6g4 g5e7 g4e5 e7d8 e5f3 e1d1 f3d2 d1d2 e8d8
2363|Mdq|g4h4|8/8/R2p3k/3P4/4BP1K/P5rP/3b2P1/8 b - -|d2e1 a6d6 g3g6 g2g3 e1g3
2363|Ms|g1h2|3r3k/p6p/1p2Q1p1/3q4/6P1/3PR2P/P2R1P1K/2r5 b - -|c1h1 h2g3 h1g1 g3h4 d5h5 g4h5 g6g5
2363|gv|f6d7|2r2rk1/1p1n2q1/1Bp1p3/p1Q1b3/P3P1p1/2N3P1/1P1R3P/5RK1 w - -|d2d7 g7d7 c5e5 f8f1 g1f1
2363|iv|d3e4|r3k2N/pb4pp/1bp2n2/n2q4/1P2P3/5B2/P1P3PP/RNB1QK1R b q -|b7a6 f3e2 f6e4
2364|Mmas|a4a5|3kr2r/3q4/2p2p2/P3p3/1QB1Pn2/1P1P3P/2P2PP1/4RRK1 b - -|f4h3 g2h3 d7g7 g1h2 h8h3 h2h3 e8h8
2364|gkeaf|b8a6|r1b2rk1/pp5p/n1pNp1pQ/2q2p2/4p3/6P1/PP2PPBP/3R1RK1 w - -|d6c8 a8c8 d1d7 f8f7 d7f7 g8f7 h6h7 f7f6 h7b7 c8b8 b7a6
2364|qD1|b2b4|8/7p/1p4p1/3k1p2/1P1p1P2/P2K2P1/7P/8 b - -|b6b5 h2h3 h7h6 g3g4 f5g4 h3g4 h6h5 f4f5 h5h4
2364|xc|d4e6|3r2k1/6pp/bp2N3/8/1p2pP2/1Pq5/r1P2QPP/3RR1K1 b - -|d8d1 e1d1 a2a1 f2e1 c3e1 d1e1 a1e1
2365|D|d4e2|r2qk2r/1pp2pp1/p2p1n1p/2bNp3/4P1b1/1B1P2Q1/PPPNnPPP/R1B1K2R w KQkq -|d5f6 d8f6 g3g4 f6f2 e1d1 e2g1 c2c3
2365|Mdc|b7c8|1nb3k1/r4Rpp/p3B3/8/4P2q/2p5/PPP3P1/3R2K1 w - -|f7f6 a7f7 d1d8
2365|Mkfs|c7b6|Q3r2r/R2q4/1k1p4/2pP3p/1P1P1ppP/2P1b3/1P4PN/7K w - -|a7b7 d7b7 a8a5
2365|i|c4a5|2kr2r1/1pp1bqp1/p3b2p/N3Q3/8/2P1P3/PPB2PPP/R4RK1 b - -|d8d5 e5f4 d5a5 f4f7 e6f7
2365|z1|e6e7|8/4k3/6p1/4P2p/4K2P/8/8/8 w - -|e4d5 g6g5 h4g5 h5h4 d5e4 h4h3 e4f3 h3h2 f3g2 h2h1q g2h1 e7e6 g5g6
2366|Mc|c6d4|1k5r/pp1r1pRp/8/2Q2P2/2Pn4/3b3P/PPq5/K5R1 w - -|g7g8 d7d8 c5d6 b8c8 d6d8
2366|P5|g4f3|8/8/8/8/8/4NKpp/7k/8 b - -|h2g1 f3g3 h3h2 g3f3 h2h1q
2367|M2as|d6c7|r1b1kbnr/1pqnpppp/p7/3R4/2BN4/5Q2/P1PP1PPP/2B1K2R w Kkq -|f3f7 e8f7 d5f5 f7e8 c4f7 e8d8 d4e6
2367|MU|b3e6|r3rk2/1p3p2/2p1qN1p/p7/P7/3p2Q1/1P4PP/2R3K1 w - -|f6h7 f8e7 g3c7 e6d7 c1e1
2367|hD|d6h2|r2q1r2/pppb1pp1/2n1p1k1/6N1/2PP2Q1/8/PP3PPb/R1B2RK1 w - -|g1h2 f8h8 h2g1
2367|h|f7c7|1k2r3/ppR4Q/8/3p4/3P3N/2P3rq/PP5P/1K3R2 b - -|h3f1 b1c2 f1e2 c2b3 e2b5
2368|Ms|g7h6|8/p4Q2/1p4pk/1bp3Nq/8/1P3PK1/Pr4P1/8 w - -|f7f8 h6g5 f8f4
2368|M|d3e4|r1b2Q2/pppk1p1p/8/4p3/2B1K3/6q1/PPPP4/R1B5 b - -|g3f4 e4d3 f4f3
2368|cq|h2g3|Q7/2p2rk1/8/2qP1p2/7p/1P4P1/P4PP1/R5K1 b - -|h4g3 a1f1 g3f2 f1f2 f7e7 a8a6 e7e1
2368|e|d7e5|r4rk1/1bq1bppp/p2p4/1p2n3/4PQ1P/P1N2N2/1PP5/2KR1BR1 w - -|f3e5 d6e5 f4g4 g7g6 d1d7 c7c5 d7b7
2368|ir|c5c6|8/8/p1P3p1/5p2/4q2k/P5p1/3R4/2QK4 b - -|e4h1 d1c2 h1c6 c2b1 c6c1
2369|M|c4b3|r1b5/3n3R/2p2p2/p4P2/qp1P4/1k2P3/5PQ1/1NK5 w - -|g2g8
2369|a|h5d1|2rq1rk1/2N1p1b1/1Q5B/8/P2Pp3/7P/5PP1/2Rb2K1 w - -|h6g7 g8g7 c7e6
2369|e|g4h5|7Q/4kp2/p3p2p/6pK/7P/P4P2/1P2nP2/6r1 b - -|g1h1 h8h6 h1h4 h5g5 h4h6
2369|q|d3e4|7k/bbqp1p1p/p3p3/1p3P2/1P2BP2/P5r1/2P1Q1P1/3R1R1K b - -|c7d8 e2h5 b7e4
2371|kes|g5f6|8/p2q1p1k/5QpP/1Pp5/P1P2P2/4PK2/3r4/1B6 b - -|d7h3 f3e4 h3g2 e4e5 d2d5 c4d5 g2b2 e5d6 b2f6
2372|Ms|c2c1|1Q5R/4kpp1/2q5/pp2p1P1/3bN3/P4PK1/8/2r5 w - -|h8e8 c6e8 b8d6
2372|Ms|c5c7|2r2rk1/1pq1bNp1/4p1Pp/3p1p1Q/1p1B1P2/P3P2P/8/5RK1 w - -|h5h6 f8f7 h6h7 g8f8 h7h8
2372|MvU|c3b3|Q7/p1p1p2p/2n3pk/2q5/2B1n3/PK5P/1PP3P1/RN6 b - -|c6d4 b3a2 c5c4 b2b3 c4c2
2372|g|c3b4|7r/2q1kpR1/4b3/p3Pp1P/1PrBp2P/P7/1P2Q3/1K1R4 b - -|c4d4 d1d4 c7e5
2372|zD1|e5e4|8/8/7p/3k1p1P/4p3/3K1P2/4P3/8 w - -|f3e4 f5e4 d3c3 d5c5 e2e3
2373|Ma|f6h6|r5r1/3n1p1k/3p3q/2pPn2Q/1p2PR2/6RP/1PB3P1/6K1 w - -|h5h6 h7h6 f4h4
2373|MmfsR|e8c8|2kr3r/pp4Rp/2p2Rb1/4B2p/1N5q/1P6/P1P5/2K5 w - -|f6c6 b7c6 g7c7 c8b8 b4c6 b8a8 c7a7
2373|as|f3d2|r2qk2r/ppp2p2/2nb3p/3p4/1P1Pb1p1/P3P3/1B1NBPPP/R2Q1RK1 b kq -|d6h2 g1h2 d8h4 h2g1 e4g2
2373|idcs|c5f2|1r4r1/q2k1pBQ/2p1p3/p2p4/P1b4N/8/5bPP/2R1R2K w - -|g7d4 f2d4 h7f7 d7c8 f7g8
2373|vr|g2f1|8/5kp1/p6p/2p1P3/2Pnq3/2R3P1/3Q4/5K2 b - -|e4h1 f1f2 h1h2 f2e3 h2g3 e3e4 g3g6
2374|M2as|b6d7|r2qr3/p2n1kp1/3B3p/N2bPB2/6P1/2P5/5Q1P/6K1 w - -|f5e6 f7e6 f2f5
2374|gkc|f8h6|3r4/p4p1k/1p4pB/4b3/4p1b1/1NPq2P1/PP3P1P/2Q1R1K1 b - -|d3f3 c1e3 d8d1 b3d2 f3e3 h6e3 d1e1
2375|Mc|c6e5|r2q1r2/p3kp1R/1p2p1P1/3Pn3/6Q1/P1b5/1P3PP1/2KR4 w - -|g4e6
2375|Mf|f8h7|r3r3/pp1qbk1n/2p2p2/3p4/3P1P2/2NQ4/PPP4P/6RK w - -|d3g6 f7e6 f4f5 e6d6 g6g3
2375|p|g7f8q|4rQ1R/pn3k2/6R1/2p5/2P2p2/1P1p3P/P3pP2/3B2K1 b - -|e8f8 d1e2 d3e2 h8f8 f7g6 f8e8 f4f3
2376|M|g5f6|r3k2r/pp2bpp1/2p2Bqp/8/P1RPpP1K/4P3/3N2PP/3Q1B1R b kq -|g6f6 h4g4 h6h5 g4h3 f6h4
2376|q1|d6c5|8/2p5/1p4pp/1Pk5/p1P2PPP/2K5/8/8 w - -|f4f5 g6f5 g4g5 h6g5 h4h5 f5f4 h5h6 a4a3 h6h7 a3a2 c3b2 a2a1b b2a1
2376|xr|c6e5|r2q2k1/pppb4/4p2Q/3pn3/8/B1P5/P1P1KPrP/1R5R w - -|b1g1 d8g5 h6g5 g2g5 g1g5
2376|x|c8e6|8/p4pk1/2r1qnp1/1p1N3p/3Q3P/1P4P1/P4PK1/2R5 w - -|d5c7 c6c7 c1c7
2377|D6|e4g6|8/4k3/2p3Qp/p1P1P3/5K1P/1q4P1/8/8 b - -|b3f7 g6f7 e7f7 f4e4 h6h5
2378|Mv|h3h4|6k1/4R3/5pN1/1N5p/4P1PK/r7/7P/4n3 b - -|e1g2 h4h5 a3h3 g6h4 g2f4 h5h6 h3h4
2378|kfrs|g7f8|5k2/1p3r1p/p7/2p1Q1pr/2P5/1P1q4/P6P/R1B4K w - -|e5h8 f8e7 c1g5 h5g5 a1e1 e7d7 h8e8 d7c7 e8f7 c7b6 f7f6
2379|Mq|g7g6|r4r2/ppqbb2R/4ppk1/4P3/8/2N2N2/PPP3P1/2K4R w - -|g2g4 f6f5 h1h6
2379|mas|a5c5|rn3rk1/pp2ppb1/6p1/2q1PbNp/2B1pB1P/2P5/PP3PP1/R2QK2R w KQ -|c4f7 f8f7 d1b3 e7e6 g5f7
2379|p|e1f1|5rk1/1p2prbp/p1n1R1p1/3p4/3P4/2NBP2P/PP4P1/5RK1 b - -|f7f1 d3f1 g8f7 e6c6 b7c6
2380|Mas3|a7d7|8/3R4/5kp1/5p2/1P1prPPp/P2R1K1P/2r5/8 b - -|e4f4 f3f4 c2f2 d3f3 g6g5
2380|eD4|e4d5|8/3b4/1p1P1k2/3K2p1/1P6/1B6/8/8 b - -|d7e6 d5c6 e6b3 d6d7 b3a4 b4b5 a4b5 c6b5 f6e7 b5b6 e7d7 b6c5 d7e6 c5d4 e6f5 d4e3 f5g4
2380|gs|a2b2|2r2rk1/1p3p2/p1n1p1p1/2RpP1N1/3P3P/3QP3/1q6/5R1K w - -|f1f7 f8f7 d3g6 f7g7 g6e6
2380|z1|f6g5|8/8/p5p1/1p2p1k1/1P2K3/P7/6P1/8 w - -|e4e5 g5g4 e5f6 g6g5 f6g6 g4f4 g6h5 g5g4 h5h4
2380||e7f6|r2q1rk1/1b3ppp/p1n1pb2/1p6/3NB3/1P6/PBP2PPP/R2QR1K1 w - -|d4c6 d8d1 a1d1 b7c6 e4c6 f6b2 c6a8
2381|vP3|e1g1|8/r7/P7/1P4k1/7p/3K2p1/8/6R1 b - -|g5g4 g1a1 g3g2 b5b6 a7a6 a1a6 g2g1q
2382|p|b8c6|r1b1kbnr/pp4pp/2n1pp2/3p4/3BP3/P1N5/1qP2PPP/R2QKBNR w KQkq -|a1a2 b2a2 c3a2
2382|vD|b6d4|6k1/2r2p1p/4p1pP/4P3/3b1Q2/p1q3P1/8/5R1K w - -|f4f6 c3c6 h1h2 d4g1 f1g1 g8f8 f6d8 c6e8 d8c7
2383|Ps|d8d2|8/ppk1Np1p/2p1bPp1/2p5/2P5/1P6/P1rr2PP/3RR1K1 w - -|d1d2 c2d2 e1e6 f7e6 e7d5 e6d5 f6f7 d2d1 g1f2 d5c4 f7f8q
2383|mD3|f3e3|8/5rk1/2R3p1/6Kp/5p2/4R3/7P/8 b - -|f7f5 g5h4 f4e3 c6e6 f5f3
2384|M|h2g3|5r1k/pp4p1/3p2QP/6B1/2P1p3/1P4KR/P5P1/3q2b1 b - -|g1f2 g3h2 d1g1
2384|xc|e7c6|rk5r/bp1R4/p1n2q1p/4n1p1/2B1P3/N1P3Q1/PP3PPP/3R2K1 w - -|d7f7 a7f2 g3f2 f6f2 f7f2
2385|Dr3|h4h5|3R4/6p1/p4k2/2PK3r/8/8/8/8 w - -|d5d6 h5h1 d8f8 f6g6 c5c6
2385|P|d5d7|1qkr4/p2rQp1p/1p2pPp1/8/3bN3/6P1/PP3P1P/3RR1K1 w - -|d1d4 d7e7 f6e7 d8d4 e7e8q
2385|d|g7g6|1rb2r1k/p3bp1B/2p1p1p1/3pP3/5q2/7R/PPP1Q1PP/1K1R4 w - -|h7g6 h8g7 e2h5
2385|vd|h5h2|r3r1k1/pR2bppp/2Q2n2/8/8/2N1BP2/P4P1q/2R2K2 w - -|b7e7 e8e7 c6a8 e7e8 a8c6 h2h1 f1e2 h1c1 c6e8 f6e8 e3c1
2385||e2f1|1RQ5/3r1p1k/6pp/4P3/3p1P2/6PK/7P/5q2 w - -|h3h4 g6g5 f4g5 h6g5 h4g5 f7f6 g5h4 f1f5 c8h8 h7g6 b8g8
2386|Ds|b5c5|5b2/8/4K2p/p1kP2p1/3N2P1/5P2/8/8 w - -|d4b3 c5b5 b3a5 b5a5 d5d6 a5b6 d6d7 b6c7 e6f7 f8a3 f7e8
2386|c|f2f4|1krn2Q1/pp4p1/3p3p/3Bpbq1/2R2P2/8/PP4PP/2K1R3 b - -|g5f4 c1d1 f5g4
2386|d|d1d2|1r1r2k1/pppb1p1p/4p1p1/4P1Pq/2P1Q2P/P2BP3/1P1R1P2/2K4R b - -|d7c6 e4f4 d8d3 d2d3 c6h1
2387|4|c2b2|8/8/6p1/3kP2p/ppp2B1P/6P1/1K6/8 b - -|c4c3 b2b1 b4b3 f4h6 a4a3
2387||e1f1|r5k1/2N3pp/1p5r/3Ppp2/P1P1Pp1q/2Q4B/P4P1K/R4R2 b - -|f5e4 f1g1 e4e3 g1g7 g8h8 g7g3 f4g3
2388|D6|e7e6|8/1p1k4/p1p1q3/5Q2/PP6/6P1/7K/8 w - -|f5e6 d7e6 a4a5
2388|s|c3d1|8/pp3p1p/2p3pk/4Qp2/2PP4/3K2NP/5PP1/2qn4 w - -|g3f5 g6f5 e5f6 h6h5 f6f5 c1g5 f5h7
2389|s|c5e4|2rq1rk1/p2b1ppp/8/N2NPp2/4n3/6Q1/2P3PP/R3R2K w - -|e1e4 f5e4 a5b7 d8b6 d5b6
2390|2efs|d4d5|4r1k1/p4p1p/3p2p1/2pq1P1Q/7P/6R1/4r1P1/5R1K w - -|f5g6 d5h5 g6f7 g8f8 g3g8 f8e7 g8e8 e7d7 e8e2
2390|M6|h4h5|8/7k/4p3/4PpQK/1P2qP2/P7/8/8 b - -|e4e2 h5h4 e2h2
2390|MsU|a6d3|3r4/2R2Qp1/5b1k/p3p2p/1p2P3/1P1qN1P1/1P5P/7K w - -|f7f6 g7f6 e3f5 h6g5 c7g7
2390|Ps|c4e3|2r2rk1/5p1p/3q1p2/1P1ppQ2/8/4nPP1/7P/1RR2BK1 w - -|f5c8 f8c8 c1c8 g8g7 b5b6 e3f1 b6b7 f1d2 b7b8q
2390|c|e5b2|6k1/1p2ppbp/p1p3p1/8/4P3/4B3/PqP3PP/3Q2K1 w - -|d1d8 g7f8 e3h6 b2b1 g1f2 b1c2 f2g3 c2c3 g3h4 c3g7 h6g7
2390|eh|g1g7|3q2k1/1pp2rRp/2npQ3/3Np3/1p2P2P/3PP3/rPP5/2KR4 b - -|g8g7 d1g1 g7h8 e6f7 a2a1 c1d2 a1g1
2390|qr|d8e8|4k3/1R6/1p6/pP4rp/n7/2p5/7K/5R2 w - -|f1f7 a4c5 b7e7 e8d8 e7a7
2391|v|g6d6|6k1/5pp1/p1rq3p/1pbQ4/8/2B4P/1P4P1/4R2K w - -|e1e8 g8h7 d5f7 d6d1 e8e1 d1e1 c3e1
2392|p|g2g3|2rr4/pb3ppk/1p1b1n1p/3pq3/7Q/1NN1PBPP/PPR2P2/3R2K1 b - -|c8c4 h4c4 d5c4
2393|D6|d4c4|8/p6Q/6p1/6k1/2K5/1P6/P7/4q3 b - -|e1h4 h7h4 g5h4 c4d3 g6g5
2393|Dr5|e5d7|8/3n1kP1/5P2/6PK/8/8/8/8 w - -|h5h6 f7g8 f6f7 g8f7 h6h7
2393|M2vPL|g6f4|5rk1/bpp2pp1/p1n4p/8/PP3N2/1QP3NP/3Rrp1K/3R4 b - -|f2f1n h2h1 f1g3
2393|Mrs|g7h6|r2q3k/4r3/p2bB1Pp/1p1Pp3/2p1P3/5Q2/PPP5/1K3R2 w - -|f3f6 e7g7 f1h1 d8f6 h1h6 g7h7 h6h7
2393|vfr|d8d6|4k1nq/1Q6/1P1rb3/2p2p1p/2P5/3P4/P2B1Kp1/4R3 w - -|b7b8 e8e7 d2g5 e7f7 b8d6
2394|7|g3h3|7k/5r2/p1pQ4/2PpP3/8/7r/4K3/8 w - -|e5e6 f7f3 e6e7
2394|cD|b6d5|8/7p/3pk1p1/p2n4/5PP1/1P6/3KB3/8 w - -|e2c4 g6g5 d2d3
2395|Ms|c8g4|rn1r1k2/pp4pp/2p5/4B1N1/2B3b1/8/PPP1R1PP/2K4n w - -|e5d6 d8d6 g5h7
2395|M|g7f8|5k2/3r3p/1p4p1/p1p1Qp2/8/1P5P/P2q1PP1/4R1K1 w - -|e5f6 d7f7 f6h8
2396|3|b6b5|8/R7/5kp1/1p6/1r3PP1/5K2/8/8 w - -|g4g5 f6e6 a7g7 e6f5 g7f7
2396|M|c8h3|r2q1k1r/1pp1bp2/p1np1N2/4p1B1/2B1P2P/3P1Q1b/PPP2PP1/2KR4 w - -|f6d7 f8e8 c4f7 e8d7 f3h3
2396|adq|f4e2|3r2k1/5pp1/7p/2pP4/2PnP3/4Q1PP/3RN2K/q7 b - -|a1e1 d2b2 d8a8 h2g2 a8a1 e3g1 e1e2 b2e2 a1g1 g2g1 d4e2
2397|PD7|d8a8|Q7/8/p3pp2/8/4k3/2rr3P/P2p2P1/R6K b - -|d3d5 h1h2 c3c1 a8a6 d2d1q a6e6 d5e5 e6c6 c1c6
2397|PDr7|c1b2|8/2r3kp/6p1/6P1/7P/1p6/1Qp2K2/8 b - -|g7g8 b2b3 c7f7 f2g2 c2c1q b3b8 f7f8
2397|q|d4d5|1r6/3kp2r/3pNb2/BPPP2p1/P5p1/4Pp2/5P2/1R3RK1 b - -|b8h8 e6f8 h8f8 c5c6 d7e8 c6c7 e8f7 c7c8q f8c8
2398|fD|g6f6|5bk1/5p2/2np1r1p/2p1p2Q/7N/2q4P/5PP1/2BR2K1 w - -|h5g4 f8g7 g4c8 g8h7 c8c6 c3c2 d1f1
2399|D3|d4d8|3R4/8/4k3/p3r1p1/1p6/1P1K4/P1P5/8 b - -|e5d5 d8d5 e6d5 c2c4 b4c3 d3c3 d5e4
2399|Pq|h2h4|1k6/8/4P3/p1b5/2N4P/1p6/5PP1/5K2 b - -|a5a4 f1e2 b3b2 c4b2 a4a3 b2d3 a3a2 d3c5 a2a1q
2399|cf|h8h7|r2qbk2/b3nppr/p1n1p2p/1p1pPP1P/3P3N/P1N1B3/1PQ3P1/R4RK1 w - -|f5e6 f8g8 e6f7 e8f7 f1f7
2399|f|c8c5|r7/1p1k1ppp/p3p3/q1rpP3/P7/1Q6/5PPP/2R2RK1 w - -|c1c5 a5c5 b3b7 c5c7 b7a8
2399|idf|d5e7|3r3k/1p2npp1/pq2pn1p/2N5/1P1P4/P4PQ1/3B1KP1/7R w - -|d2h6 e7g6 h6f4 h8g8 f4c7 b6c6 c7d8
2399|q|h2h5|8/8/8/4KppR/4b3/6k1/8/8 b - -|g5g4 h5h6 g3f3 h6h1 g4g3
2400|3|a3a2|8/R5pk/4KP2/6P1/1p6/8/p2r4/8 w - -|a7g7 h7h8 g7a7 a2a1q a7a1
2400|ms3|c3c4|2r5/p7/4p1pp/3k1p2/2P2K1P/6P1/P4P2/2R5 b - -|c8c4 c1c4 e6e5 f4f3 d5c4
2400|r|d8c8|2r2b1k/p7/1p2p2p/4Np2/5Q2/6R1/Pq3PP1/6K1 w - -|e5g6 h8h7 g6f8 c8f8 f4c7 h7h8 g3g6 b2a1 g1h2
2400||d8f7|6k1/1p3n1p/5p2/2Q3p1/3Np3/1P4PK/P3Pq1P/8 w - -|c5c8 g8g7 d4f5 f2f5 c8f5
2401|Mvcfs|h1e1|1r4k1/p1pnq3/7Q/6N1/5p2/3Pb3/PPP3PP/1K1RR3 b - -|b8b2 b1a1 b2b1 d1b1 e3d4 c2c3 d4c3 b1b2 e7e1
2401|c|e4d5|2b2r1k/p4qp1/2p3rp/1pPPQ3/1P6/1B5P/P2R1PP1/5RK1 b - -|f7f3 e5h2 c8h3 g2g3 h3f1
2401|h|a5c7|1B3rk1/2Qbbppp/8/1N1p4/2qPn3/7P/PP3PP1/R3R1K1 b - -|c4b5 a2a4 b5b8
2401|s|f8e7|r2qk2r/pbpnbppp/1p6/3p1PN1/3Pp3/1BP5/P1P3PP/R1BQ1RK1 w kq -|g5e6 f7e6 d1h5 g7g6 f5g6
2402|Ms|h2h3|r4rk1/ppp2ppp/3p4/2nPp3/2P1n2q/4PB1P/PP1BK1P1/RN1Q1R2 b - -|h4f2 f1f2 e4g3 e2e1 c5d3
2402|M|h6h7|r7/ppp3QR/1nkp4/4p3/4P1P1/2N2q2/PPP5/2K5 b - -|f3f4 c1b1 f4f1 c3d1 f1d1
2402|as|e5c4|2r1k2r/pp2pp2/3p3p/3Q2p1/2n5/1Bq5/P1P2PPP/2KRR3 w k -|b3c4 c3c4 e1e7 e8e7 d5d6
2402|s1|d4c4|8/8/1p6/p4kp1/P1K4p/1P5P/6P1/8 b - -|f5f4 c4b5 f4g3 b5b6 g3g2 b6a5 g5g4 h3g4 h4h3
2402|vP|a4a5|8/7k/6p1/P3r2p/1P3p2/5P1P/3QpqPK/4R3 b - -|e5g5 e1g1 e2e1q d2e1 g5g2 g1g2 f2e1
2402||e7g8|1rbq1rn1/2b2p1k/p4n1N/2p1p1Q1/2PpP3/3P2N1/P3BPPP/R4RK1 w - -|h6f5 c8f5 g3f5 f6e8 g5h5
2403|1|g5h6|8/8/5ppk/8/4P1Pp/5K1P/8/8 w - -|f3f4 h6g7 g4g5 g7f7 f4g4 f6g5 g4g5 f7e6 g5h4
2403|M2|h8h7|2r5/b2q2pk/3p1p2/1p1NpP2/1P1nP3/1B1R4/P5PP/2r2R1K w - -|d3h3 h7g8 d5e7 g8f8 e7g6 f8e8 h3h8
2403||c4c5|r3kb1r/1b3pp1/p2p1P1p/1pq1pP2/3N2P1/PPN1B2P/2PQ4/2KR4 w kq -|d4b5 c5c6 f6g7 f8g7 b5d6
2405|Mr|e7f6|rn3b1r/pbN2ppp/2q2k1n/8/2p2B2/8/PP3PPP/R2QR1K1 w - -|d1d8 f8e7 d8e7 f6g6 e7g5
2405|cfr|c8e6|rn3bnr/pp2kBpp/3qb3/2p1p3/8/BQ6/P4PPP/RN3RK1 w - -|f7e6 d6e6 b3b7 b8d7 b7a8
2406|D1|h7h5|8/8/4p3/4k2p/4P3/3K4/7P/8 w - -|d3e3 e5f6 e3d4
2406|M2as|g8h8|r1q2r1k/3b1pRn/3p3p/p1pN4/1pP1P3/PP1P3P/1B1b2PN/R5K1 w - -|g7g8 h8g8 d5e7
2406|Mf|d2c2|3r2k1/pQ3ppp/6q1/8/8/P3PNB1/2R1KP1P/8 b - -|g6d3 e2e1 d3d1
2406|eds|d2d6|2r2rk1/p3qppp/1pnQ4/4p1Pn/4P3/1P2BP2/PP5P/1K1R1B1R b - -|f8d8 d6e7 d8d1 b1c2 d1f1 h1f1 c6e7
2406|q|e4e3|7k/p4p1p/8/4p1Q1/3p4/4q3/r1P3PP/2R4K w - -|g5f6 h8g8 c1f1 e3f4 f1f4
2406|q|g2f3|4r3/pp2r1pk/7p/3Rpq2/4R3/2N2P2/PP5P/4Q2K b - -|f5f3 h1g1 e7e6 h2h3 f3h3
2406||d4d3|2r5/7k/3q2pP/6Q1/1p2r3/3p1R2/PP6/1K3R2 w - -|f3f6 d6f6 g5f6
2407|7|b4b5|8/8/8/1Rq3p1/P2p1p2/6k1/6P1/1R5K b - -|c5c2 b5g5 g3f2
2407|MvrsL|d7a4|1r3r1k/5pR1/pq2pn2/3pN3/b2P4/2P1P3/P1Q2P1P/2K3R1 w - -|c2h7 f6h7 g7g8 f8g8 e5f7
2407|dqs|c4b6|r6k/pppb2p1/1n3N1p/q2P4/5Q2/8/PPP3PP/5R1K w - -|f4e4 g7f6 f1f6 a5d2 e4e5 d2c1 f6f1 h8g8 f1c1
2407|ecs|c2f5|4r3/pp3p1B/2p4k/2n2Q1N/2b5/2P2P2/PP3KPP/4r3 b - -|c5e4 f3e4 e1f1 f2e3 f1f5
2407||a4b3|r2r3k/1p3pp1/1q3pnp/p1b2b2/4N3/1BP3B1/PPQ2PPP/3R1RK1 b - -|b6c6 e4d6 f5c2
2407||g5g2|r4r2/2p3kp/3p2p1/p2P1p2/1p6/3Q1P1R/PPP2Pq1/1K1R4 w - -|d3d4 g7g8 d4h4 f8f7 h3g3
2408|Mars|c1e1|8/1p3rk1/3Q4/P2Pp1p1/1P4Pp/2P2Pq1/6N1/4RK2 b - -|f7f3 f1g1 g3f2 g1h2 f3h3 h2h3 f2g3
2409|q|f1e1|r5kr/pp3pq1/4b3/3nP3/1B4p1/P2Q2N1/1P3PP1/2R1R1K1 b - -|d5f4 d3d2 g7h6 d2f4 h6f4
2410|3|g1h2|2R5/8/3r4/1p4PP/8/Pk6/2p3PK/8 b - -|d6d5 c8c2 b3c2 g2g4 d5g5
2410|dq|a4f4|5rk1/pp3ppp/4pn2/1Pb1n2q/5Qb1/2P2N2/P2BBPPP/R4RK1 b - -|c5d6 h2h3 e5f3 e2f3 d6f4
2410|r|d1e1|1k6/1p6/p2q1p2/8/1P6/4N1rP/4Q3/2R1K3 b - -|d6b4 e1d1 b4d4 e2d2 d4e3 d2e3 g3e3
2410||d1g1|r4r2/2qnbppk/p7/2p1pP2/1pQ1P3/1P2B2P/P1P1N3/2K3RR b - -|d7b6 f5f6 b6c4 g1g7 h7h8 g7g5 e7f6 g5h5 h8g8 e3h6 f6g7
2411|1|f2e2|8/1p6/4pk2/1p1p2p1/1P1P1pP1/P3PP2/4K3/8 b - -|f4e3 e2e3 e6e5
2411|Madfs|d3d2|5rk1/1R2Qppp/8/5bN1/2r5/8/3q1PPP/4R1K1 w - -|e7f8 g8f8 b7f7 f8g8 e1e8
2411|MrsW|e1d2|4rBQ1/pb1p2pp/n1p5/1qp3P1/3k4/7B/P2K3P/RN4NR b - -|b5d3 d2c1 e8e1 c1b2 e1b1 a1b1 d3c3
2411|grs|h8h7|5q2/2r2p1k/4p2r/4PpQP/p1p2P2/7P/1P6/3R2RK w - -|d1d8 f7f6 g5g6 h6g6 h5g6 h7g7 d8f8 g7f8 e5f6
2411|i|b6c4|r6r/pp2kpp1/3pq3/2p1P3/2n4p/5P1N/PQP2BK1/3R4 w - -|b2b7 e6d7 e5d6 c4d6 d1e1 e7d8 b7a8
2412|kDs|d7f6|r4rk1/1bp2ppp/1p2pn2/4N1q1/1nPP4/pP1B2N1/P3QPP1/1K1R3R w - -|d3h7 f6h7 h1h5 g5f6 d1h1
2413|Ms|c5c3|r3r1k1/p4p1p/2p2RpQ/1p1bP3/7R/2q5/6PP/7K w - -|f6g6 f7g6 h6h7 g8f8 h4f4 d5f7 h7f7
2414|3|b5b4|2r3k1/5pp1/7p/7P/1K4P1/1R3P2/8/8 b - -|c8b8 b4c4 b8b3 c4b3 f7f5 b3c4 g8f7 c4d4 f7f6 f3f4 f5g4
2414|c|f2e2|7r/4pkbp/5pp1/4n3/1PP1Q3/4B3/4q1PP/3R3K w - -|e4d5 e7e6 d5b7 f7g8 d1d8 g7f8 b7e7 e2d1 e3g1 d1d8 e7d8
2415|Mq|f2f3|8/5B2/1k3p2/2p1p2P/1pK1Pnb1/1P3P2/P2N4/8 b - -|g4c8 a2a3 c8a6
2415|d|f3f6|7k/2p1Qpp1/5r1p/3N4/2P5/7q/3n1P1P/4R1K1 w - -|e7d8 h8h7 d5f6 g7f6 d8d2
2416|D7|h5h4|5r2/8/p2P2k1/5rp1/7p/3Q2KP/8/8 w - -|g3g4 g6g7 d6d7
2416|D|a6b5|2r5/p5k1/3q2pp/1brPpp2/8/3Q1PNP/P1R3P1/2R3K1 w - -|d3a3 c5c2 a3d6 c2c1 g1h2
2416|MkrsO|e7e6|r4b1r/pp4p1/1k1Nqn1p/2R5/4PB2/3N4/PP4PP/7K w - -|d6c4 e6c4 f4c7 b6a6 c5a5
2416|m|e4d6|r4rk1/p1qnb1pp/2pN4/4p3/6b1/1P3N2/PBP1QPPP/3RR1K1 b - -|g4f3 g2f3 e7d6 e2d3 f8f6
2417|D6|b8a7|5Q2/kp6/p7/8/1P4Pp/7q/4K3/8 w - -|f8f3 h3f3 e2f3 a7b6 g4g5
2417|Ms|h1h2|1k4r1/1p4q1/p2p4/4p3/2P5/PP1R1B2/1Q3PPK/6R1 b - -|g7g3 f2g3 g8h8 f3h5 h8h5
2417|q|c1d2|r5k1/1R4Pp/pP6/8/2nP2P1/2P5/3q1QK1/8 w - -|f2d2 c4d2 b7c7 a8b8 b6b7 b8b7 c7b7
2418|Mfs|c5d6|2k5/Qp6/2qP3r/4p3/3n4/5Np1/PP2B1P1/1K1R4 b - -|c6e4 e2d3 e4d3 d1d3 h6h1 f3e1 h1e1 d3d1 e1d1
2419|D1|f1e2|8/8/6pp/p7/3k4/1P5P/4KPP1/8 b - -|d4c3 f2f4 c3b3 g2g4 b3c4
2419|cs|c1g5|5rk1/pp2p3/1q4p1/3p2Qp/1P1n3P/P2P2N1/2r2PP1/R4RK1 b - -|f8f2 f1f2 d4f3 g1h1 f3g5
2419|k|e6e8|4q3/1k4p1/1pn5/p1pNpP2/P3Q3/7P/6P1/6K1 w - -|f5f6 g7f6 e4h7
2420|1|f5e6|8/1p6/p3k3/8/2K5/8/PP6/8 w - -|c4c5 e6d7 c5b6 d7c8 b6a7 a6a5 a7b6
2420|D7|h3g4|8/3r1r1k/4Q2p/4P3/3p2P1/pP6/P4P1K/8 b - -|d4d3 g4g5 h6g5 e6h3 h7g7
2420||c8c2|r5k1/pp2Qpbp/5np1/5b2/5B2/5NP1/PPq2PBP/3R2K1 w - -|d1d8 a8d8 e7d8 g7f8 d8f6 c2d1 g2f1
2421|D1|g2g4|8/7p/2p3p1/1p1k1p2/5PP1/P1PK3P/8/8 b - -|f5g4 h3g4 h7h5 f4f5 h5h4
2421|Ms|d3e2|N1b1k3/pp1ppp1R/5b2/B1P5/4P1n1/5n1N/PPP1BP1r/R4K2 b - -|h2f2 h3f2 g4e3
2421|gcf|b8f4|r4r2/1b1Rn1kp/p1n3p1/1p1B4/4Qq1P/8/PPP2PP1/5RK1 w - -|d5c6 f4e4 c6e4 b7e4 d7e7 f8f7 e7e4
2421|iq|f8e8|rn2r1k1/p4ppp/1p1Q1n2/8/P4P2/B3qNP1/6KP/R1R5 w - -|c1e1 f6e4 e1e3 e4d6 a1e1 b8d7 a3d6
2422|MasL|b8d7|r5k1/pppn1r1p/1b5q/4Q1N1/3P1P2/2P5/PP5P/2K3R1 w - -|e5h8 g8h8 g5f7
2422|kD|e7h4|r2q1rk1/pp3ppp/4p3/3n1b2/3P3b/2N2B2/PP1B1PP1/2RQK2R w K -|f3d5 e6d5 d1h5 f8e8 e1d1
2422||f4c1|1br2k2/pp3bpQ/7p/8/3P4/2BB3P/PP2K1P1/2q5 w - -|c3b4 f8e8 h7e4
2423|D5|b6b5|8/3n4/2KP4/pp6/P7/8/1k6/8 w - -|a4b5 d7e5 c6c7
2423|D|c4d6|2r3k1/2rq1nb1/1R1N2p1/3Ppp1p/pQ1nP2B/P2B1P2/6PP/1R4K1 b - -|g7f8 d6c8 f8b4 b6g6 g8h7 c8b6 d7e8
2423|M|h2f4|8/ppq5/2nk4/6r1/3P1b2/N1P4B/PP4P1/R3R2K w - -|a3c4 d6d5 h3e6
2423|c|f4g3|r5k1/5ppp/p1b1p3/P1b5/7q/1QN3B1/1P1r2PP/R3NR1K b - -|h4h3 c3d5 d2d5
2423|m|f4e5|r4rk1/p4pp1/1qpb1n1p/1p2B1N1/4P1bQ/1B6/PPP3PP/RN3R1K b - -|h6g5 h4g5 d6e5
2423|v|d3d4|8/2Q3pk/2p3p1/2q2pPp/1p1R1P1P/4K3/8/8 b - -|c5c3 d4d3 c3e1 e3d4 e1e4 d4c5 e4d3
2424|pfPD|g1g2|r4b1N/ppkn2p1/1qn1Q2p/3pP3/6P1/2p5/PP4KP/RNB2R2 b - -|c3b2 b1c3 b2a1q c3d5 c7b8
2424||g4h5|r4rk1/1pqnbppp/p3pn2/7b/3N4/1BN4P/PPPB1PP1/R1Q1R1K1 w - -|d4e6 f7e6 e1e6
2425|MD|e4e5|3B4/5k2/6p1/4P1Kp/5P1P/8/5n2/8 b - -|f7g7 d8f6 g7h7 f4f5 f2h3
2425|gh|c8b8|1k1r2r1/5p1p/p2qp3/6N1/4bP2/P1Q1p3/1Pn1B1PP/2R4K w - -|g5e4 d6d5 c3c2 d8c8 e2c4
2425|z1|f4e3|8/8/p1p3p1/1pPk2Pp/1P5P/P3K3/8/8 b - -|d5e5 e3f3 e5f5
2425||b7d5|1r1qkbnr/p1pn1ppp/8/3QP3/2p2B2/8/PP2PPPP/1R2KBNR b Kk -|f8b4 f4d2 g8e7
2425||c5c4|r1r2k2/p4ppQ/4pb1p/8/2p1R3/3B1P2/P1R2PKP/1q6 w - -|e4c4 c8c4 c2c4 b1b8 d3e4
2425||f3e5|r2qkbnr/pppn1pp1/7p/4N2b/2B1P3/2N4P/PPP2PP1/R1BQK2R b KQkq -|h5d1 c4f7 e8e7 c3d5 e7d6 e5c4 d6c6
2425||g2g3|2k4r/ppp3p1/5n2/8/3q4/4R1Q1/P6P/2R3K1 b - -|f6d5 g1h1 d4e3 c1c7 c8b8
2426|2cqs|d4b3|r3kn2/1b3r2/4p3/3pP1BQ/p1p5/1nq3N1/5PP1/1R2R1K1 w q -|g3f5 e6f5 e5e6 c3g7 e6f7
2426|4|g7h6|8/8/1p1p1p1k/1P1P1KbP/2P5/p7/8/1B6 w - -|c4c5 a3a2 b1a2
2426|Mas|c7c3|R7/5pk1/4p1p1/1p1nP3/1P5R/2r2Q2/1qr2PP1/6K1 w - -|f3f7 g7f7 h4h7
2426|h|g1d4|4r3/4PR2/7k/5Pp1/3b2P1/2pK4/P7/8 w - -|d3d4 c3c2 f7f6 h6h7 f6c6
2426|q1|f6g7|8/6K1/pp4p1/7k/P1P4P/8/8/8 b - -|a6a5 g7f6 h5h4
2426|qD3|g4e4|8/4r1p1/8/5K1k/4R3/4P3/8/8 b - -|g7g6 f5f4 g6g5 f4f5 e7e4 f5e4 g5g4 e4d3 h5h4 d3e2 h4h3
2426|qD4|d5e6|8/8/3pK3/5pp1/5k2/8/2B5/8 b - -|d6d5 c2f5 d5d4 f5c2 g5g4
2426||c2b2|Q4b1r/1pk2ppp/2n1p3/6B1/5P2/3r4/Pq4PP/2R2R1K w - -|c1b1 d3a3 a8e8
2426||e7e6|8/2r5/3pkPP1/p7/3PN3/3K4/8/2b5 w - -|d4d5 e6e5 g6g7
2428|1|h2h4|8/8/p4kp1/1p1p3p/3P3P/1P2K3/P5P1/8 b - -|f6f5 b3b4 f5g4 a2a3 g4g3
2428|M2afs|f2d1|2rqr1k1/1b3p1p/p2p1b1P/1p4pQ/3NP1P1/P1B5/BP6/1K1n3R w - -|h5f7 g8h8 f7g7 f6g7 h6g7 h8g7 d4f5 g7f8 c3g7
2428|Mks|f6g6|2kr3r/Qp3p2/2p3qp/8/NP3n2/P4N2/5PPP/4R1K1 w - -|a4b6 c8c7 e1e7 c7d6 b6c8 d8c8 a7c5
2428|MmsL|e2f4|r5k1/2p3r1/bp1p3Q/3P3n/1PPR1N2/4pqP1/7P/1BR3K1 b - -|g7g3 h2g3 f3f2 g1h1 h5g3
2429|Mrs|g8g4|4kb2/ppR1n3/4P2p/5b2/1P4rB/1B6/P4PpP/6K1 w - -|c7c8 e7c8 b3a4 b7b5 a4b5
2429|x|e4f6|3q2k1/b4pp1/p3bN1p/1p2Q3/1P6/P5P1/4PPBP/2B3K1 b - -|g7f6 e5a1 d8d1 g2f1 a7d4 c1b2 d1a1 b2a1 d4a1
2430|Ms|f1g1|8/8/4p1kp/P1pqPr2/5P1K/3Q3P/P5r1/3R2R1 b - -|d5d8 d3d8 f5f4
2430|dD|f6g5|4r1k1/ppp4p/3r2p1/5pb1/2Pq2n1/P3PPP1/1P5P/R1Q1R1K1 w - -|e3d4 g5c1 e1e8 g8f7 e8e2
2430|q1|b6b5|8/8/8/1p6/2k2K1P/8/8/8 w - -|h4h5 b5b4 f4e3 b4b3 e3d2 c4d5 h5h6 b3b2 d2c2 b2b1q c2b1 d5e5 h6h7
2430|xfr|e6e7|6k1/4PR2/p2q2p1/3p2B1/1p1Nn3/1PrQ3P/P7/6K1 b - -|d6g3 d3g3 c3g3 g1h2 g8f7
2430|xf|d8d5|8/2p3pk/1pP4p/1P1Rrpq1/8/3Q3P/5PP1/6K1 b - -|g5c1 d3d1 e5e1 d1e1 c1e1
2430|x|d5b4|3r1rk1/p1q1bppp/8/1Bp3B1/1n6/8/PP1Q1PPP/2R1R1K1 w - -|e1e7 c7e7 d2d8 e7d8 g5d8
2431|1|c2c4|8/2p5/4kp1p/5p2/2PK1PP1/7P/8/8 b - -|f5g4 h3g4 f6f5 g4g5 h6g5 f4g5 e6f7 c4c5 f7g6
2431|1|f2f4|8/5p1p/3kp1p1/8/3PKPPP/8/8/8 b - -|f7f5 g4f5 g6f5 e4d3 d6d5
2431|D|b6d7|7r/pp1n3P/4kP2/3p2K1/2pP4/2P5/PP5R/8 w - -|h2e2 e6d6 e2e7 d7f8 g5h6
2431|kfqr|c3e4|r1bqr1k1/ppp2ppp/2n2n2/8/1P2N3/5P2/1PPB2PP/R2QKBNR b KQ -|f6e4 f3e4 d8h4 g2g3 h4e4 d1e2 c8f5 e2e4 f5e4
2432|xD|e3f5|r3r1k1/pp3p2/3p1Bp1/q4n2/3p1R2/6Q1/PP4PP/R5K1 w - -|g3h3 e8e1 f4f1 e1f1 a1f1
2433|p|c3e4|4rk2/1bq4p/pp3P2/2pP1Qp1/P1B1NbP1/7K/1P6/5R2 b - -|b7c8 d5d6 c8f5 d6c7 f5e4
2433||g3h3|8/8/p7/P3K2p/4P3/7k/8/8 w - -|e5f4 h3g2 e4e5 h5h4 e5e6
2434|Mas|a8b8|1rr5/pQ3ppb/3bkq1p/4p2P/8/2P2P1N/PP4P1/2KR3R w - -|d1d6 e6d6 h1d1 d6c5 b2b4 c5c4 b7d5 c4c3 d5b3
2435|5|g7g5|8/8/4kp1p/3p2p1/n2P2P1/3NK2P/6P1/8 w - -|d3c5 a4c5 d4c5 e6e5 e3d3 d5d4 c5c6 e5d6 d3d4 d6c6 d4e4 c6d6 e4f5
2435|MW|g5f6|2N3r1/3Q4/p3PK2/kp1pP3/4q3/6P1/8/2R5 b - -|e4f3 f6e7 f3f8
2436|ar|h4g4|r4r1k/pp2pP1b/1n2B2b/3p1PN1/2pn1Bq1/2N3P1/PPP3Q1/R3K3 w Q -|f4e5 h6g7 e5g7 h8g7 f5f6 e7f6 e6g4
2436|f|d2d3|8/1bkpq1b1/1p4Q1/5n2/3n1p2/1B1P4/PPP2PPP/R1B2RK1 b - -|d4e2 g1h1 f5h4 g6g4 b7g2 g4g2 h4g2
2436|pD|e5f6|2r2rk1/p2nq3/1p3P1p/6p1/3P1NR1/P5R1/3Q2PP/7K b - -|d7f6 g4g5 h6g5 g3g5 g8f7
2436||c5c4|r4rk1/5ppp/pb1qpn2/3p4/P1pn4/2NBBP1P/2PQ1PP1/RR4K1 w - -|b1b6 d6b6 e3d4 b6c7 d4f6
2437|Mads|f6g5|r1bq1r2/2pnb1pk/p1n1p3/1p2P1p1/3P3P/2N5/PP3PP1/R1BQK2R w KQ -|h4g5 h7g8 h1h8 g8h8 d1h5 h8g8 g5g6 d7f6 e5f6 f8f6 h5h7 g8f8 h7h8
2437|Mas|e8f7|5br1/2q2k1p/5pn1/p6Q/P2B4/1p1b2N1/1Pr2PPP/K3R3 w - -|h5d5 f7g7 d4f6 g7f6 g3h5
2438|Mxkrs|d4f3|r2qr3/1pp2B1k/p2p1bRB/7n/4P3/2N2n2/PPPQ3P/2K5 w - -|h6f8 f6g5 g6h6 g5h6 d2h6
2439|D|g4h2|1k1r1b1r/pp3pp1/2p5/1PPp4/Q2Pp3/2N1PqPp/P2B1P1n/R3KR2 w Q -|b5c6 f3g2 e1c1
2440|Mks|c3d1|r3r1k1/pQp2pbp/6p1/8/6n1/PP2q3/1BP3PP/1R1N1R1K b - -|e3f4 f1f4 e8e1 f4f1 e1f1
2440|Mmas|g3h2|2r2rk1/8/4pp2/1RPp1qp1/1Q1Pn2p/2P4P/5PPB/2R1N1K1 b - -|f5f2 g1h1 e4g3 h2g3 f2f1 h1h2 h4g3 h2g3 f1f4
2440|cfh|a8a7|2b2b2/r3kp2/p7/1p2n1P1/4Q3/1NP1P3/qP3P2/2K4R w - -|e4e5 c8e6 e5c5 e7e8 h1h8
2441|M|e4e3|8/p2rq3/1p1k1n1Q/3p1P2/8/P3p3/6PP/2R4K w - -|h6f4 e7e5 f4b4
2441|q|e1e6|2kr2nr/ppp3pp/3bR3/8/8/8/PPP2PPP/RNB3K1 b - -|d6b4 c1d2 b4d2 b1d2 d8d2
2441||d4c2|1k1rr3/ppp4p/8/P4p2/q3p2N/1P2Q1PP/2n2PBK/3R4 w - -|e3g5 d8d1 b3a4
2441||e5c6|r3r1k1/pp2qppp/2N5/3n1Q2/3P1P2/8/PPP3PP/R3R1K1 b - -|e7e1 a1e1 e8e1 g1f2 e1f1 f2e2 b7c6
2442|D6|f6f5|8/5p2/1p4kp/p1p2p2/P3qPPK/1P1Q3P/2P5/8 w - -|d3e4 f5e4 h4g3
2442|as|b7b5|3rr1k1/p4ppp/q7/1p1P1P2/2NK1Q2/1P6/PB6/6R1 w - -|g1g7 g8g7 f4g5 g7f8 b2a3
2442|x|e4e3|5rk1/pR2rp1p/2Q3pP/2b3q1/8/1B2p3/PPP5/1K3R2 w - -|f1f7 e7f7 b7f7
2442||c6e5|r3r1k1/ppp1qpp1/5n1p/4n3/1b4bB/2N2N2/PP2BPPP/R2QR1K1 w - -|f3e5 b4c3 b2c3 e7e5 h4f6 e5e2 e1e2
2444|1|d5d4|8/8/8/7P/1P1k4/5p2/4p3/4K3 w - -|e1d2 d4e5 h5h6
2444|Mvcs|e4f3|5r1k/2p3p1/p2p2p1/1p2n1B1/8/2PP1B1q/PP3KP1/R2QR3 b - -|e5g4 f2g1 h3h2 g1f1 h2h1 f1e2 h1g2 f3g2 f8f2
2444||g7g6|r1bqk2r/1p1nbp2/p1n3pp/3pPN1Q/8/2NBB3/PPP3P1/R4K1R w kq -|f5g7 e8f8 g7e6 f8g8 d3g6
2445||g6f5|1r3rk1/p1q2p1p/1n1p3Q/5p2/2pRP3/1P6/2P3PP/5RK1 w - -|h6g5 g8h8 g5f6
2446|acs|b1c3|r1br2k1/ppp2ppp/2n2P2/2b5/2P5/2NP1N2/PP1KBqPP/R1BQ3R b - -|d8d3 d2d3 c8f5
2446|c|h8g8|rnbq2r1/ppp3kp/3p3n/7Q/3bP2R/8/PPP3PP/RNB4K w - -|c1h6 g7h8 h6e3 g8g7 e3d4
2447|6|f2d4|8/8/8/6k1/2qQKpP1/7P/8/8 b - -|c4e2 e4d5 f4f3 h3h4 g5h4
2447|D|h2g1|r1bk4/ppp2R2/6B1/3Pp3/3nN3/2QPK1P1/P7/6q1 w - -|e3d2 g1h2 e4f2
2447|cfr|h2h1|6k1/1p4p1/3p4/pP2q2p/P5r1/4B2Q/5P2/6RK b - -|e5e4 f2f3 g4h4 f3e4 h4h3 h1g2 h3e3
2447|xfD|g3h4|8/pb4pk/4pr2/2pq4/7Q/P1P4P/1P3BP1/5R1K b - -|f6h6 h4g4 h6g6 f1d1 d5g2 g4g2 g6g2
2447||d3f4|3k1r1q/2p1N1R1/1p1p4/p2Pp3/P1P2nR1/1P5P/6BK/8 w - -|e7c6 d8c8 g7g8 c8b7 g8h8
2449|Md|d6d1|8/1b5p/1p2p1p1/2q4k/p3PQ1P/P1p2P2/6PK/3r4 w - -|g2g4 h5h4 g4g5 h4h5 f4g4
2449|cfs7|a4a5|8/7k/6p1/P5Qp/5p1P/1P6/4rrPK/8 b - -|f2g2 g5g2 f4f3 g2f2 e2f2
2449|q|c1e1|4q3/p6k/b2P2p1/5np1/2pQ1p2/P1B2P2/6PP/4R1K1 b - -|e8e1 c3e1 f5d4 d6d7 d4e6 e1a5 c4c3 a5c3 a6b5
2449|z3|h2h3|8/8/8/5kp1/5pR1/5P1K/r5P1/8 b - -|a2f2 h3h2 f2f1 g4g3 f4g3
2450|zD1|e4f3|8/5p2/4k1p1/7p/5P1P/5KP1/8/8 b - -|e6f5 f3f2 f5g4 f2g2 f7f6
2450||d4b5|2r4r/2qnkpp1/p3p3/1N1b3p/8/P3QP1P/1PP1B1P1/1K1R3R b - -|c7c2 b1a1 c2b3 e3b3 d5b3
2451|M2mars|h6f7|rnbk3r/pp2Rn2/1bp3p1/8/2B1P2Q/3P3P/P2q2P1/5R1K w - -|e7d7 d8d7 f1f7 d7d6 h4e7
2451|qD|f1d1|8/8/1p6/pPp1p3/P1P2bk1/3P2p1/6Kp/3R4 b - -|f4e3 d1a1 e3f2
2451||d5c3|r3k2r/pb1n1pb1/1p2p1p1/2p1q1Bp/4N2P/2nP1QP1/PP3PBR/2KR2N1 w kq -|b2c3 b7e4 d3e4
2451||d8d3|8/1p4pk/p6p/4Q3/4P3/1P1R3P/P5PK/2q2r2 b - -|c1e1 e5f5 f1f5
2452|M|b2b4|5rk1/1RP3p1/7p/5n2/1Q2N3/3q2P1/5PKP/5R2 b - -|f5e3 g2h3 d3d7 g3g4 d7g4
2452|P6|d8a8|q7/3P1p1k/2P3p1/8/7p/7P/p5PK/3Q4 w - -|d7d8q a8d8 d1d8 a2a1q d8h4
2452||d8b6|r1b1kb1r/4nppp/pq2p3/1N1nN3/8/1P6/1PP2PPP/R1BQR1K1 w kq -|e5c4 a6b5 c4b6
2452||e4g6|1r5k/2p1b1p1/p3B1Qp/1p2P3/7P/P1q2Pp1/3N2P1/3R1K2 b - -|c3d4 g6g3 e7h4 g3h4 d4h4
2453|Dr|f7e8|4k3/8/8/b3NPpp/2KBP3/1p5r/1P6/8 w - -|f5f6 a5d8 f6f7 e8f8 c4d5
2453|MvrsU|b1c3|1n1k2Br/1p3Qpp/r1p5/p2p4/1b1P2P1/1KNq4/PP3P1P/R1B1R3 b - -|a5a4 b3b4 d3d4 b4a3 d4c5 b2b4 c5c3
2453||b5b6|8/4qk1p/1P4p1/2pn1pP1/3rp2P/1Q1P4/8/3RR1K1 b - -|e4e3 b6b7 e3e2 b3d5 d4d5
2453||d4h4|4r1k1/1b2q1bp/p5p1/1p1pP1N1/7Q/1P1B3P/P5P1/4R1K1 b - -|g7f6 e5f6 e7e1 h4e1 e8e1
2454|5|h5h4|8/6k1/6p1/3P4/1p1K3p/1p1N4/8/8 w - -|d4c4 b3b2 d3b2
2454|D3|f3f6|8/8/1p2kr1R/pP6/P1pP4/8/1K6/8 w - -|h6f6 e6f6 b2c3 f6f5 c3c4 f5e4 c4c3
2454|M2s|g1f1|6rr/Bppk1p2/p2p4/3Nn3/2PQ2nq/1P2P1N1/P3RP2/R4K1B b - -|h4h1 g3h1 h8h1 f1g2 g4e3 g2h1 g8h8 d4h4 h8h4 h1g1 e5f3
2454|Mx|h5f3|2kr1b1r/Qpp1pppp/3p1n2/3P2B1/8/2NB1b1q/PPP2P2/R4RK1 w - -|a7a8 c8d7 d3b5 c7c6 b5c6 b7c6 a8c6
2454|c|f3e4|r2qr1k1/ppp2ppp/8/2b1Pb2/2p1P3/3BB3/PP4PP/RN1QR1K1 b - -|c5e3 e1e3 d8d4 d1d2 c4d3
2454|kcs|b5e2|k1r3r1/pp3p2/8/6Pp/3pbP2/NP2n3/P1P1Q2P/R1K5 b - -|c8c2 a3c2 g8c8 c1b2 c8c2
2454|kr|g5g4|2k3r1/1N6/1pP5/p2Pqp2/P3p1pr/3pP2P/Q5P1/5RK1 w - -|d5d6 h4h8 a2f7 g8g7 d6d7 c8b8 c6c7
2454|p|c5c4|r3k2r/p3qp2/2p2n2/Qb2p1pp/2p1Pp2/2NP4/PPP2NPP/R4RK1 w kq -|a2a4 b5a6 a5a6
2454||e3f4|2k1r2r/1bp4p/p1pP2p1/8/3N1q2/BQP5/PKP5/R7 w - -|d4e6 f4f7 d6d7
2455|2q|a1d1|3rr1k1/pp4pp/4b3/2b1P3/5Bp1/2P3P1/P1P4P/3RKB1R b K -|d8d1 e1d1 e6d5 f1b5 e8d8 f4g5 d5f3
2455|5|f2f4|8/8/4n3/4kp1P/P1p2P2/2P1K3/1P6/8 b - -|e6f4 h5h6 f4d5 e3e2 e5f6 a4a5 f6g6
2455|qr6|e7d6|8/6Q1/p2k2p1/1p4p1/2pP4/2P5/Pq3PK1/8 w - -|g7e5 d6d7 d4d5 b2d2 e5e6 d7c7 e6c6
2455|zq1|g7f6|8/8/5kp1/5p1p/7P/5KP1/5P2/8 w - -|f3f4 f6f7 f4g5 f7g7 f2f3 g7f7 g5h6
2456|D3|g3g4|8/8/1p6/1R4P1/5Kr1/7k/8/8 w - -|f4f5 h3h4 f5g6
2457|kfD|f4g6|4r1k1/6b1/p5n1/2pPp3/bqPp3B/7P/5QP1/5RKN w - -|f2f7 g8h7 f1f5 b4b1 g1h2
2457|s|d5b6|2rq1r1k/1b2bpp1/pn2pn1p/1p2N2N/8/2PQ4/P1BB1PPP/R3R1K1 w - -|e5g6 f7g6 d3g6
2458|fs|f7f2|3q2k1/p7/6pp/P1bp4/4p3/1QP5/1P2BrPP/3R2K1 w - -|d1d5 f2e2 g1f1 e2f2 f1e1
2459|D3|e2e5|8/5pp1/3k3p/1p1rR3/3P1P2/2K3P1/7P/8 b - -|d5e5 d4e5 d6c5
2460|vq|h2g2|8/Q3pp2/3pk3/4q2P/1P6/P3P1RP/2r2PK1/8 b - -|e5e4 g3f3 c2c8 a7d4 c8g8 g2h2 e4f3
2461|Mvas|g3h4|1b2r1k1/p4ppp/1pp5/5q2/1P1Pb2P/2Q4P/P2B1P2/R3RBK1 b - -|b8h2 g1h2 f5f2 f1g2 f2g2
2461|Ph|h1h2|8/8/1P6/p1K5/P1P5/7k/6pQ/8 b - -|h3h2 b6b7 g2g1q c5c6 g1a7
2461|s|a7a5|r1bqr1k1/2bn1pp1/2p1pn2/pp4N1/3P4/B2B1Q2/PPP3PP/R4R1K w - -|d3h7 f6h7 f3f7 g8h8 f7h5 d8g5 h5e8 d7f8 a3f8
2461|s|e3d4|3r2k1/1p4pp/3q1r2/p2pn3/P2B4/1P5P/3Q1PP1/1R3RK1 b - -|e5f3 g2f3 f6g6 g1h1 d6e6 h1h2 g6h6 d2h6 e6h6
2462|MvPr|a3c5|2Q5/p3kp2/3q4/2B5/4p2n/1PN1P1pn/P2PB3/R4K2 b - -|g3g2 f1e1 g2g1q e2f1 g1f2 e1d1 f2d2
2462|M|d2d1q|q2QQ3/5pbk/6p1/2p5/1p3P2/6P1/rP5K/1R1q4 w - -|e8g8 h7h6 d8g5
2462||b8c6|r1b1k2r/1p1n1pp1/p1n1p2p/2bq4/3NN3/4Q1B1/2P1B1PP/3R1RK1 w kq -|e4c5 d5c5 f1f7
2462||d4c2|r2qkb1r/pp1np2p/3pp1p1/1Bp5/6Q1/2N4P/PPnP1PP1/R1B2RK1 w kq -|b5d3 d7e5 g4a4
2463|M|h6h5|r4r2/3qn2k/p3p1p1/1p2P1Qp/1PppbP2/P3P3/7R/4K1R1 w - -|g5h5 h7g7 h5h7
2463|zq4|e1d2|8/8/p7/1p6/1P4p1/1k2KbPp/3B1P1P/8 b - -|b3c4 d2e1 a6a5 b4a5 b5b4 a5a6 b4b3
2464|d|g7h6|2r1r1k1/1pqbbp2/p1n2n1p/4pN2/P1B1P3/8/1PPNQ1PP/3R1RK1 w - -|f5e7 c6e7 f1f6
2465|D|g4g3|8/2kn4/8/2PP4/pK6/6p1/8/2B5 w - -|c1f4 c7c8 f4g3 d7f6 b4c4
2465|MqsH|d6e5|1N6/5ppk/8/3PB2p/4Pn2/4nPKP/4r3/6R1 b - -|g7g5 h3h4 e3f1 g1f1 e2g2
2465|Prs4|c4b3|8/4k3/2p3K1/4PP2/p7/Pbp5/2B5/8 w - -|g6g7 b3c2 f5f6 e7e6 f6f7 c2b3 f7f8q
2465|as|c7c5|r2q1rk1/pb1nbppp/1p2p3/2ppB1P1/3P3P/3BP3/PPPN1P2/R2QK2R w KQ -|d3h7 g8h7 d1h5 h7g8 e5g7
2465|pkD|h7h6|2r1rk2/pp3p2/4p2Q/3p2Nn/3P1qb1/2P5/PP1N1PP1/4RRK1 b - -|f8e7 f2f3 e8h8 f3g4 h8h6 f1f4 h5f4
2465||f3d5|2r3k1/1p2qpp1/p1p2n1p/3B4/2Q5/4P2P/PP1R1PP1/6K1 b - -|e7d7 d5f7 d7f7 c4f7 g8f7
2466|4|c6e4|8/8/1p3p2/p1p1kP2/2Ppb1PK/P2B4/2P5/8 w - -|d3e4 e5e4 h4h5 b6b5 c4b5 c5c4 b5b6
2466|q4|f1b5|8/3b4/5pp1/1B1k2p1/1K1P4/P5PP/8/8 b - -|d7b5 b4b5 f6f5 b5b4 d5d4
2466|q|h8h5|rnk2B2/pp1b2Q1/1qp1p3/4P2r/2P5/2P1bN2/P5PP/3R3K w - -|f8e7 b6d8 e7d8
2467|cs|b5b4|r2r2k1/5p1p/p2p1qpQ/2p5/np2P3/2P2PN1/1P1R2PP/2KR4 w - -|g3h5 f6h8 d2d6 d8d6 d1d6 g6h5 d6d5 h8g7 d5g5
2468|afs|a1c1|6k1/Q4pp1/5n1p/3p4/8/1PBq1P2/P3r1PP/2R3K1 b - -|e2c2 c1c2 d3d1 g1f2 d1c2
2468|v1|h3h4|8/5pp1/4p3/3kP2p/5P1P/2K2P2/8/8 b - -|g7g5 f4g5 d5e5
2469|4|g6h5|8/8/4p2k/p2pP2b/3K3P/P7/6B1/8 w - -|g2h3 h5f7 h3g4
2469|q1|d2c3|8/5pp1/4p2p/1kp1P3/4PPPP/2K5/8/8 b - -|g7g6 h4h5 g6h5
2469||c7f7|6k1/1p3R1p/2b3p1/3pPpN1/3r4/P6P/1P3PP1/6K1 b - -|d4d1 g1h2 h7h6 f7f6 h6g5
2470|qD1|h7g7|8/1p4k1/p1pp1p2/8/1P1PP1K1/P1P5/8/8 w - -|g4f5 g7f7 c3c4 b7b6 a3a4
2470|qD|b6b4|8/8/8/4b1p1/1R1p2Pp/1P2p1kP/2P1K3/8 b - -|g3h3 b4b5 e5f4 e2f3 e3e2 f3e2 h3g2
2471|D|c3d5|r2q1rk1/pb2bppp/5n2/2pN2B1/2B5/P7/1PPQ1PPP/2KR3R b - -|f6d5 g5e7 d5e7 c4f7 g8h8
2471|Mid|h1g1|Qb6/6pk/6rp/1R6/4Q1P1/4P2q/R4P2/6K1 b - -|b8h2 g1h1 h2f4 h1g1 h3g4 g1f1 g4d1
2471|r1|g5g4|8/2p5/1p1k1p2/1P5p/1P1K1Pp1/6PP/8/8 w - -|h3g4 h5g4 d4e4 d6e6 f4f5 e6d6 e4f4 d6d5 f4g4
2471|r3|c8d8|3k4/6R1/2K3p1/3P4/r6P/4p3/8/8 w - -|g7g8 d8e7 d5d6 e7f7 d6d7 a4d4 g8e8
2471||h7h5|1Q1R4/p1r2pk1/1p4p1/5p1p/8/4P2P/P1q2PP1/6K1 w - -|d8g8 g7f6 b8d8 c7e7 d8d6
2472|h|f5d4|r4rk1/4p1bp/p1pq2p1/3pN3/3n4/1P5P/PB3PP1/R2Q1RK1 w - -|d1d4 c6c5 d4c3
2472|q1|h5g4|8/8/p1pk2p1/3p1P2/PP1K2pP/8/8/8 w - -|f5g6 d6e6 d4e3 e6f6 h4h5 d5d4 e3d4 g4g3 d4e3 g3g2 e3f2 g2g1q f2g1
2473|3|f7e7|8/P3R3/4p3/1P6/4kP1p/r3p3/4K2P/8 b - -|a3a2 e2d1 e4f3
2473|M|g8f6|r1bq1b1r/ppppk1p1/2n2n1p/7Q/2BpP3/1P6/P1P2PPP/RNB1K2R w KQ -|c1a3 d7d6 h5f7
2473|v|d7e5|r1b2r1k/pp3pp1/4p3/3pn3/5B2/2qBP3/P4PPP/RQ3RK1 w - -|f4e5 c3e5 b1b4 h8g8 d3h7 g8h7 b4f8
2473|z1|a3a4|8/5p2/p3k1pp/4P3/P4KPP/8/8/8 b - -|e6d5 a4a5 d5d4 h4h5 d4d5 e5e6 d5e6
2473|zD3|f2f3|8/5p2/5kp1/7p/5P1P/1r3RP1/6K1/8 b - -|b3f3 g2f3 f6f5 f3f2 f5g4 f2g2 f7f6
2474|6|c6d6|8/8/1p1qp1kp/p3p2p/1pP1P2K/1P3QP1/P4P2/8 w - -|f3h5 g6g7 h5e8
2474|cqs|f6d5|3r3r/1k1p1ppp/1p1Bp3/1P1n4/8/2P2PP1/6BP/3R2K1 w - -|f3f4 d8c8 c3c4 c8c4 d1d5 e6d5 g2d5
2474|f|e1g1|r2q1rk1/ppp2ppp/1bn5/4N3/3P1P2/2P5/P1P1Q1PP/R1B2RK1 b - -|c6d4 c3d4 d8d4 c1e3 d4e3 e2e3 b6e3
2474|h|e5f7|r3k2r/ppqn1Npp/2pbpn2/8/2BP1BP1/8/PPP1QP1P/2KR3R b kq -|d6f4 c1b1 e8g8
2475||c8c2|5rk1/4pp1p/p2pb1p1/q6P/1p1QP1P1/1P3P2/P1r1B3/1K1R3R w - -|b1c2 a5a2 c2d3 a2b3 d3d2
2476|4|f3f4|8/5k2/2B2p2/1p3K1p/b1p2P1P/P1P5/1P6/8 b - -|a4c2 c6e4 c2d3 b2b3 d3e4
2476|c|e4e5|2k3r1/pbpp1p1p/1p1bpq2/4P3/3P4/2P2B2/P4PPP/RN1Q1RK1 b - -|b7f3 g2g3 f6f5
2476|d|d6g3|rn3rk1/ppp3pp/6p1/3P4/2B3Pq/3P1pbP/PPP5/RN2QRK1 w - -|d5d6 g8h8 f1f3 b8c6 e1g3 h4g3 f3g3
2476|fr|f1e1|7k/5B1p/8/5Pp1/1PP1n1P1/7q/P3Q3/4K3 b - -|h3h4 e1d1 e4c3 d1d2 c3e2
2476||g1f1|2k5/p1p1qp2/4b3/1p1Q3p/2p5/2P5/P4PrP/R1B1RK2 b - -|g2f2 f1g1 f2f1 e1f1 e6d5
2477|c|d1d6|2k3rr/1b5q/p2Rp3/1p2n3/4PP1P/2N1Q1P1/PPP1B3/4R1K1 b - -|h7h4 e3c5 c8b8 d6d8 h4d8
2477|f|d3b5|1k1r2r1/3n1p2/p3p2p/1B2P3/3q1P2/5Q2/PP2K1P1/R2R4 b - -|d4b2 e2e1 b2b4
2477|q|e8g8|r1b2rk1/ppp2ppp/2n1pn2/3p4/3P4/2N1PN2/PqPQBPPP/R4RK1 w - -|a2a3 f6e4 c3e4
2477|q|f8g7|r6r/3R1pkp/bq3n2/4p3/Pp2P3/1Q2bP2/NP4PP/4K2R w K -|b3f7 g7h6 f7g7 h6h5 h2h4 e3f2 e1d1
2477|z1|g2g3|8/6p1/5k1p/5P2/6P1/5KP1/8/8 b - -|f6g5 f3e2 g5g4 f5f6 g7f6 e2f2 g4h3
2477||g4f3|8/p4pk1/3Q2b1/3B4/1P3P2/5KP1/2q5/8 b - -|c2d1 f3e3 d1d3
2478|c|e7d6|7Q/3q1p2/2pkp1p1/3r3p/8/P1P2R2/1KP5/8 w - -|c3c4 d5d1 h8f8 d6c7 f3f7
2478||f1c4|2r2rk1/1p2p2p/3p2pQ/q5Pn/p1B1P3/P1N2P2/1P6/R3K2R b KQ -|c8c4 h1h5 f8f7
2479|1|c5c6|8/p7/2Pp4/4k3/P7/6K1/8/8 b - -|e5e6 g3f4 e6e7 c6c7 e7d7
2479|d|e8d7|r4b1r/p2k2p1/1qN1bn1p/2pp4/Q2P1B2/2N5/PP3PPP/4R1K1 w - -|c6a7 d7e7 a7c6
2479|gv|a8b8|1r2n2r/2qpkppp/pRn1p3/2R5/2N5/2PQB3/2P2PPP/6K1 w - -|c5c6 c7c6 b6b8
2479|q|a3c2|4r1k1/p1p2ppp/1p2r3/1P6/P1Pp1Q2/3P2Pq/2NB1P1P/R5K1 b - -|e6h6 g3g4 h6h4 f2f3 e8e2 c2e1 e2h2
2479||f3e5|2kr3r/ppp2ppp/2nbpn2/4N2q/3P4/2N1B2P/PPP1BP2/R2Q1RK1 b - -|h5h3 e2g4 h3h4
2480|PD3|f3f2|8/8/1P6/2K1k3/1R5p/7P/r4p2/8 w - -|b6b7 a2a5 c5b6 a5a6 b6a6 f2f1q b4b5 e5e4 b7b8q
2480|d|a2a3|4r1k1/4r1p1/1p1q3p/p2pb3/6P1/P1PN1Q2/1P2R1P1/4R1K1 b - -|e5h2 g1h1 e7e2 e1e2 e8f8 e2f2 f8f3
2480|kcfs|f6h5|r2q1rk1/pp2bpp1/3p3Q/3Np2n/2BpP3/3P1b2/PPP2P1P/R3K1R1 w Q -|e1d2 f8e8 g1g7 h5g7 a1g1 e7f8 d5f6 d8f6 h6f6
2481|3|b4b3|8/5k1p/R6P/6PK/8/pr6/8/8 w - -|a6a7 f7g8 a7a8
2481|f|c1c6|6k1/pp4pp/2r1p3/4Qp2/4pP2/1P2K3/1P1R2P1/5q2 w - -|e5b8 g8f7 b8b7 f7f6 b7c6 f1e1 d2e2 e1g3 e3d2 g3d3 d2e1
2482|D3|f3f4|8/6p1/p4k2/1p6/1Pr2RK1/P7/5P2/8 b - -|f6e5 f4c4 b5c4 g4f3 e5d4 a3a4 c4c3 f3e2 d4c4 b4b5 a6b5 a4b5 c4b5
2482|df|e7d6|1r3rk1/1bq2ppp/p2bpn2/8/PpBN1N2/1P2P1Q1/5PPP/3R1RK1 w - -|d4e6 f7e6 f4e6 d6g3 e6c7
2482|s|b6e3|6kb/4Qp2/p1p3pB/8/5P2/1r2q3/6PP/5R1K w - -|e7f8 g8h7 f4f5 e3h6 f8f7
2482||b7b5|r2q1rk1/2p2ppp/4p3/pQ1pP3/3P2nn/P1P1PN2/1P4PP/R1B1R1K1 b - -|h4f3 g2f3 g4h2 b5e2 d8h4 e1d1 h4g3
2482||f8d8|rn1r2nk/1p3p2/pq5p/2bpPB2/8/2N4Q/PPP3PP/R1B4K w - -|c3a4 b6c6 a4c5
2483|f|c6d5|k2r4/pp1b1pp1/7p/3p2b1/1Nq1p1P1/Q1P3BP/PP3P2/1K1R4 w - -|b4d5 d7a4 b2b3 c4d5 d1d5
2483|q5|f7e6|8/8/2k1K2p/3p4/1pp2N2/7P/1P4P1/8 b - -|d5d4 e6e5 d4d3 f4d5 d3d2 d5e3 c4c3 b2c3 b4c3
2483||e2e3|r4rk1/6p1/p3p1Qp/1pp5/8/P3qbP1/1P3R1P/1BR3K1 w - -|g6h7 g8f7 c1c3
2484|f|g2f3|2k1r1r1/1p2np1Q/p7/8/8/2PBBb2/q4P1P/3RK1R1 w - -|h7h3 f7f5 g1g8 e8g8 h3f3
2484|q|e5c3|6k1/7p/p5pK/P2p4/2n5/2B1P1PP/2P5/8 b - -|c4d6 h6g5 d6e4
2485|D3|e4d4|2r3k1/p5pp/4rp2/4p3/3R4/PP6/2P2PPP/4R1K1 b - -|e5d4 e1e6 d4d3 c2c4 d3d2 e6d6 c8e8
2486|D|c1c8|2R4k/6p1/3q2p1/4p3/1r2Q3/4P3/5PPP/6K1 b - -|h8h7 e4c2 b4b2 c2c1 b2d2
2486|P5|d6b7|8/Kn6/1Pk5/P7/8/8/8/8 w - -|a5a6 b7d6 a7b8 c6b6 a6a7 b6c5 a7a8q
2486|f|d3c5|3qk2r/3r1pb1/4p1pp/2N1P3/2p2P1n/1P2P3/PB2Q1PP/R4RK1 b k -|d7d2 e2c4 d2g2 g1h1 g2h2
2486|qD4|f4h6|8/8/4p2B/p3P3/Pp4b1/1Ppk2P1/8/2K5 b - -|g4f3 h6g5 f3d5 g5d8 d5b3 d8a5 d3c4
2486|q|b3b2|6k1/pp2bp1p/4b1pB/4P3/1P1Q4/P1r4P/1q4P1/1B3R1K w - -|f1d1 c3h3 g2h3 b2d4 d1d4
2486||b1b2|8/4pk2/p2p1p2/1rpP1P1p/4qNR1/1P6/PK5Q/8 b - -|e4e5 b2c2 e5f5
2487|as|c1c7|6rr/1pR2p1k/p3q2p/3pPn2/3P4/5N2/PP1Q1PP1/5RK1 b - -|g8g2 g1g2 f5h4 g2g3 h8g8 f3g5 g8g5 d2g5 h6g5
2487|zq1|c7d6|8/5p2/2pk1p1p/4pP2/1KP1P1PP/8/8/8 w - -|h4h5 d6c7 b4c5 c7b7 c5d6
2488||e1c1|2kr2nr/pp3pbp/2n1b1p1/3qp3/8/2B1QN1P/PPPNBPP1/2KR3R b - -|g7h6 e2c4 h6e3 c4d5 e3d2
2489|ch|b4a5|r2k2nr/1p3ppp/4p3/PB1pPb2/Q2q1P2/P7/3B2PP/R3K2R b KQ -|d4a1 e1f2 a1b2
2489|qD|c4c6|5Q2/1p1k1p2/1rr1p1p1/3pP3/8/5qP1/5P1P/1R3RK1 w - -|b1b6 c6b6 f1c1 b6c6 c1b1 b7b6 b1a1
2489||b7e7|3r2k1/4Qpp1/1N5p/1q6/8/8/2p2PB1/4R1K1 b - -|d8d1 b6d5 d1e1 e7e1 b5b1
2490|c|b4d5|7r/p1ppk3/1p2pq2/3nN1p1/3PQp1p/7P/PPP5/1K2R3 w - -|e5g4 f6g7 e4d5
2490||c8a6|rn2k1nr/p1p2ppp/b3p3/3p4/1b2P3/2N5/Pq1BNPPP/R2QKB1R w KQkq -|a1b1 b2a3 b1b3
2491|M2as|g8h8|r2q3k/1pp3Rp/pb2P3/3b4/1P2p3/P6P/1B3rP1/RN1Q2K1 w - -|g7h7 h8h7 d1h5 h7g8 h5h8
2491|M|d4a1|4r2r/1k4p1/1pb1qp2/4p2p/1Q5P/6P1/3B3K/bR6 w - -|b4b6 b7c8 b6b8 c8d7 b1b7 c6b7 b8b7 d7d8 d2a5 e6b6 a5b6
2491|c|a1b3|3r4/1b1qb2k/p3p2p/1p1pPr2/2pPBP2/PnP4P/1P2Q3/4B1RK w - -|e2h5 d7e8 e4f5 e6f5 h5f5 h7h8 g1g6
2491||g2g1|8/6p1/2k2b2/2Pp3R/p2P2p1/3R2P1/1r5P/6K1 b - -|b2b3 d3d2 a4a3 h5h8 b3b2
2491||g7g6|r1br2k1/ppb4p/5pp1/3p3Q/8/3B4/PP3qPP/R3R2K w - -|d3g6 h7g6 h5g6 g8f8 g6h6
2492|c|c8e6|r4rk1/1p4pp/p2qbp2/3p4/P2Q4/3B2R1/2P3PP/5RK1 w - -|f1f6 f8f6 d4f6 d6d7 f6h6
2494|Mvs|a5b5|r5k1/pp4pp/1b2b3/1q1NP1p1/7P/2P2Q2/PP4PK/5R2 w - -|f3f8 a8f8 d5e7 g8h8 f1f8 e6g8 f8g8
2494|ds|e5f4|2r2rk1/2q2pp1/p5bp/5N2/3pNbP1/3Q1R1P/PPPR4/6K1 w - -|f3f4 c7f4 d3d4 g6f5 e4f6 g7f6 d4f4
2494|vcD|b5c3|6r1/p1pk3p/8/8/1K2pPnQ/1PNP2P1/3qb2P/R5R1 b - -|g8b8 b4a3 d2c3 h4h7 d7d6
2495|D|d7e6|r7/p1p2pk1/1p2p1p1/4P3/1nP1QN1r/8/1P2N2q/1K3R2 w - -|f4e6 f7e6 e4a8 h4h8 a8f3
2495|MsH|h8f8|2krNr2/pp1n3p/2p1Q1p1/q3P3/3P4/2P5/P1P3PP/1R5K w - -|e6c6 b7c6 e8d6 c8c7 b1b7
2496|D6|d3d5|6k1/2P2p2/4p1p1/3q3p/P7/4QKP1/7P/8 w - -|e3e4 d5d1 f3g2 d1d2 g2h3 d2c1 e4a8
2496|P1|g3g4|8/8/8/4k2p/2K2pPP/5P2/8/8 b - -|h5g4 f3g4 f4f3 c4d3 e5f4 g4g5 f4g3 g5g6 f3f2 d3e2 g3g2 g6g7 f2f1q
2496|q1|e3e4|8/6p1/4p3/pp2P2p/4KPkP/6P1/PP6/8 b - -|g7g6 e4d4 g4g3 d4c5 g3f4 c5d6 f4f5
2497||b2f2|5rk1/5ppp/8/q2p1b2/5P2/2R2Q2/5RPP/7K b - -|f5e4 c3a3 a5c5
2498|3|a5a4|8/1kr4p/5Rp1/1KP2p2/p6P/6P1/8/8 w - -|c5c6 b7a7 f6d6
2498|q|e7e8|4R3/8/4pk2/3p1p2/3P1Kp1/4P1P1/5P2/4b3 b - -|e1b4 e8d8 b4e7 e3e4 e7d8
2498|s|f6e4|2kr3r/Qp3pb1/2pp3p/4q3/B3n2p/N1P2P2/PP3P2/R4R1K w - -|a4c6 b7c6 a3c4 e5c5 c4b6 c5b6 a7b6
2498||g5e5|r3kb1r/pp3ppp/4p3/2ppq2n/8/2NQPP2/PPP4P/2KR2NR w kq -|d3b5 e8d8 c3d5 e6d5 b5b7 h5f6 b7a8
2499|Mr|h1g1|7r/1p2kp1p/2p1pp2/pPP5/P2Pp3/4P2q/1QN5/R4RK1 b - -|h3g3 g1h1 g3h4 h1g1 h8g8
2499|as|a3a2|r5k1/5ppp/4bn2/1pq1pN2/1p2P3/1P1B4/r1PQ2PP/R4R1K w - -|a1a2 a8a2 f5g7 g8g7 d2g5
2499|f|d7c7|7k/p1R2Bp1/1pb2q2/2r5/4p3/4P2P/P3QPP1/6K1 b - -|f6a1 g1h2 a1e5 g2g3 e5c7
2499|hD|e3h6|2q2r1k/6p1/r2p1b1B/p2Pp2P/1p6/3Q1P2/PPP5/2KR2R1 b - -|g7h6 d3g6 a6a7
2499|zD1|c5d4|8/5p2/4p1p1/1p2P1P1/k2K1P2/2P5/8/8 b - -|b5b4 c3b4 a4b4 d4d3 b4b3
2500|Mas|g7g6|8/r2n1p2/r2N1Pk1/2p1P1p1/1p1p2P1/1P3K2/P2R3R/8 w - -|h2h6 g6h6 d6f5 h6h7 d2h2 h7g8 f5e7 g8f8 h2h8
2501|D1|c2c3|8/p4k2/1p4p1/2p4p/P2pP2P/1PPP4/3K4/8 b - -|d4c3 d2c3 g6g5 c3d2 g5g4
2501|Mas|f3f4|8/6rk/p6p/3P2P1/N3PPK1/1Q4P1/P7/5q2 b - -|g7g5 f4g5 h6h5 g4h5 f1h3
2501|d|d7f6|r3rbk1/1bq2ppp/5n2/p1pnpNQ1/Pp5N/1P1P2BP/2P1BPP1/R4RK1 w - -|f5g7 h7h6 g7e8 h6g5 e8c7
2501||a3b4|4rk2/3Qnpp1/4p3/p3P1N1/1q4PP/8/5P2/5RK1 w - -|g5h7 f8g8 h7f6 g7f6 d7e8 g8g7 e5f6
2501||c2c7|r7/2R2ppk/1p1b3p/8/r2Pp2P/4PbP1/1Q3P2/2R3K1 b - -|d6c7 c1c7 a4a2 b2a2 a8a2
2501||f3f4|r5r1/pp1q1p1k/3p1B1p/2b1p2b/2B1PP2/3Q4/PPP2P1P/R5RK b - -|c5f2 g1f1 g8g3 f1f2 g3d3
2502|D3|d4d3|6k1/3R4/1r1p4/p1p1PK2/P4P2/3p4/8/8 w - -|e5e6 d3d2 f5g6 g8f8 g6f6
2502|afs|a1c1|2kr3r/ppp1npp1/8/5P2/2P1n1p1/1N4P1/PP1B2P1/2RQ2K1 b - -|e7f5 d1g4 h8h1 g1h1 e4f2 h1g1 f2g4
2502|g|h7h5|3r1rk1/3p4/1qn1pbp1/p1Nn2Np/1p6/1P5Q/P2B1PPP/2R1R1K1 w - -|c5d7 d8d7 h3e6
2503|cqs|c3d4|4rrk1/1p1b2q1/6PR/p2p4/3P4/3Q2P1/PPB5/1K5R b - -|g7h6 h1h6 e8e1 d3d1 f8f1 b1c1 e1d1 c2d1 d7g4
2503|dc|c8e8|4rk2/ppp2pp1/6br/8/6Pq/2Q4P/PP3PK1/2R1R3 w - -|c3a3 e8e7 c1c7 h4h3 a3h3
2503|i|e5f5|2kr4/2p2p2/p1R4p/b4qp1/8/P1N2P2/1P3BPP/4R1K1 w - -|c6c5 f5c2 c5a5
2503||f8f5|3r3k/1pp3p1/p5Pp/5r2/8/P1PBP1Q1/1qPK4/7R w - -|g3c7 d8d3 d2d3 b2b5 c3c4
2505|D|b4a3|8/8/8/8/P7/QP5k/KNq3r1/8 b - -|c2c1 a4a5 g2g1
2505|Mmads|f3g4|rnbqk2r/1p3pp1/p1pb4/3p3p/2PPp1P1/2N1P3/PP1NB1PP/R1BQ1RK1 b kq -|d6h2 g1h2 h5g4 h2g1 h8h1 g1h1 d8h4 h1g1 g4g3 d2f3 e4f3 f1f3 h4h2 g1f1 h2h1
2505|f|e8c8|2kr1bQ1/2q2r1p/p3p1p1/3pPp2/1p1N1P2/4B3/PP4PP/R5K1 w - -|d4e6 f8c5 e6d8 c5e3 g1h1
2506|c|a3e3|6q1/1QR5/5r1k/1p1pNp1p/1PpP1PpP/4r1P1/1K6/8 w - -|c7c8 g8g7 b7b8 h6h7 c8c7
2506|z1|f4f3|8/8/3k1pp1/p1p4p/PpP1P2P/1P3KP1/8/8 b - -|d6e5 f3e3 f6f5 e4f5 g6f5
2506||d1h5|1k1r2r1/pp1n1p2/3b1p2/3N3Q/3P3N/6Pq/PP3P1P/2R1R1K1 b - -|g8h8 h5f5 h8h4 f5h3 h4h3
2508|D|g2g1q|2k3r1/pp6/2p1PP2/8/3N4/2P5/PP3n2/2K1R1q1 w - -|e1g1 g8g1 c1c2 c8d8 d4f5
2508|q1|f5f4|8/7p/1p6/p2p2PK/PP3k2/2P5/8/8 w - -|b4b5 f4e3 h5h6
2508||c5e4|r4r2/pp3pkp/2pR1np1/4p1Q1/1q2n3/2N2B1P/PPP2PP1/5RK1 w - -|c3e4 f6e4 g5e5 g7g8 d6d4
2509||b7f7|8/5R2/1p1kp1Q1/2n5/p2pr1PP/P7/1P2PK2/2r5 b - -|d4d3 e2d3 c5d3 f2f3 d3e5
2509||g7h6|1n1b4/q6p/4prpk/1p1pQ3/1PpP3P/2P1P1P1/8/3B1RK1 w - -|f1f6 d8f6 e5f6 b8d7 f6g5 h6g7 g5e7
2510|Ds1|e5d4|8/p1p3p1/2p4p/5P2/P2k2PP/5K2/8/8 w - -|g4g5 h6g5 f5f6 g7f6 h4h5
2510|acqs|h4h5|r4rk1/6p1/4p1qp/1p5P/1b4P1/1P2BP2/PKR1Q3/7R b - -|a8a2 b2a2 f8a8 a2b1 b4c3 e3a7 a8a7 e2e6 g6e6
2510|kvrs|g8g7|rn3r2/3p2k1/2p1p2R/2P3N1/p2P4/P7/3Q1PK1/1q6 w - -|g5e6 d7e6 d2g5 g7f7 h6f6 f7e8 f6e6
2511|D3|e3f3|8/5p2/5r1p/R6K/6PP/5k2/8/8 w - -|a5f5 f6f5 g4f5 f3e4 f5f6 e4e5 h5h6 e5f6 h4h5
2511|Mms|e6d5|r4rk1/pp3ppp/2p5/q2bB3/4R3/bPP2QPP/P4PB1/R5K1 w - -|f3f6 g7f6 e4g4 g8h8 e5f6
2511|as|f3d4|r5r1/2p2p1k/1pp1bp1p/8/3NPq2/P2P3P/1PP1QPP1/R4R1K b - -|g8g2 h1g2 a8g8 g2h1 f4h4 e2f3 e6h3 f3g3 g8g3
2511|d|c7c6|r3kb1r/4pppp/p1p2n2/1p1Nq3/P1p1P3/1P3Q2/5PPP/3RKB1R w Kkq -|f3f5 e5d6 d5f6 e7f6 d1d6
2511|k|d5f5|r1b2rk1/p1pn1pb1/1p2p3/5q2/3P3Q/2P2N2/PP2B1PP/R4RK1 w - -|f3g5 f5g6 e2h5 g6h6 g5f7 f8f7 h5f7
2511|vr|d1e2|5r2/1pp4k/2np4/p3p3/P1B1p3/2PP1P2/1P2Q2q/R4KR1 b - -|f8f3 f1e1 h2g1 e1d2 e4e3
2511||e6d7|8/2pk4/3b4/1p6/1P2Qp1p/P4B1q/5P2/6K1 w - -|e4h7 d7e6 h7g6 e6e5 g6g7
2512|1|a7a5|8/5kpp/1p6/p1pp4/3P4/PPP1K3/6PP/8 w - -|d4c5 b6c5 b3b4 a5b4 a3b4
2512|5|e3g2|8/4n3/6k1/1p1p2Pp/1PpP1p1P/2P5/4K1N1/8 b - -|g6f5 g2e1 f5g4 e1f3 g4g3
2512|Mfs|g2g3|8/3Qbppk/p3p2p/Bp2P3/3P1PP1/6K1/P3q3/2R5 b - -|e7h4 g3h3 e2e3 h3h4 g7g5 f4g5 h6g5 h4h5 e3h3 h5g5 h3h6
2512|P5|b5b4|8/5k2/7K/6P1/1p2Pp2/p1Nn1P2/8/8 w - -|g5g6 f7e7 g6g7 b4c3 g7g8q
2512|cs|c3d5|r1b1k2r/1pppqp2/pb3n1p/3NB1p1/3PP3/7P/PPP2PP1/R2QKB1R b KQkq -|f6d5 e5h8 b6a5 c2c3 d5c3
2512|d|e7c5|r3nrk1/1bqp1ppp/p1n1p3/1pb3PQ/3NPP2/P1NBB3/1PP4P/R4RK1 w - -|g5g6 f7g6 h5c5
2512|h|d3h7|r1bq1rk1/pp3ppB/2n1pb2/8/3P3P/5N2/PP3PP1/R1BQK2R b KQ -|g8h7 f3g5 h7g8 d1h5 d8a5 c1d2 a5f5
2512|q|d1d5|r4r1k/1ppb2p1/p6p/3Qn3/6pq/1BN3R1/PP3PPN/R5K1 b - -|f8f5 a1e1 f5h5 g3h3 g4h3
2513|1|d5d4|8/3K4/8/1pp1k3/3p4/pPP5/P1P5/8 w - -|d7c6 b5b4 c3b4 d4d3 c2d3
2513|h3|f5g5|8/8/8/6R1/P7/3K1P1k/6r1/8 b - -|g2g5 d3c4 h3g3 c4b4 g3f4
2514|gdc|c5e4|2r1q1rk/1b3pp1/p3p2p/3pP1NN/1p2nPQ1/1P5R/P5PP/R5K1 w - -|h5g7 g8g7 h3h6
2514|s|d6c5|8/p7/2B4p/PPkP4/4np1P/8/5p2/5K2 w - -|b5b6 a7b6 a5a6 c5d4 d5d6 e4d6 a6a7
2515|cqD|f4h3|rnb3k1/pp1p2pp/1p5r/8/1P2p3/4P1PN/2PP1qPK/R1BQ1B1R b - -|d7d5 g3g4 g7g5
2515||b8b7|3b4/pkp3p1/1p3pP1/4p3/1P2P2p/P3BQ1P/2q2P2/6K1 w - -|e3h6 f6f5 h6g7
2516|D6|d4d5|8/4Q2p/6pk/3q4/1p5P/6P1/5PK1/8 w - -|f2f3 d5d2 g2h3 d2c3 e7f8 c3g7 f8f4
2516|PDr|d5e5|7k/5P2/2p4p/4q3/1p4rP/7R/1P3Q1K/8 w - -|h3g3 g4g3 f7f8q g3g8 f8f4 e5f4 f2f4
2516|cq|e8f7|r1b4r/p2n1kpp/2B1qp2/2Q5/3P1R2/B5P1/4P2P/6K1 w - -|c5h5 g7g6 h5f3 h8e8 c6d5
2516|q|g4f5|6r1/pN1knR2/3b3B/5b1p/2PpB3/P2P4/1P5p/5K2 w - -|e4f5 d7c7 f5e4 g8g1 f1e2
2516||a3d3|4q2k/bp4p1/7p/Pp1R3r/2P2P2/3Qp3/6PP/5R1K b - -|b5c4 d5d8 c4d3
2516||c3c4|3rr1k1/pp3p2/6b1/2pPq1N1/2P2R1P/4PQ2/P2K4/5R2 b - -|e5b2 d2e1 g6h5
2517|D3|a8b8|1R6/7p/8/7P/1k4PK/pr6/8/8 b - -|b4c3 b8a8 c3b2 h4g5 b3b6
2517|D|b5b6|8/1R6/1P3p1k/2N3pp/4P2P/6K1/1r6/5b2 b - -|g5h4 g3h4 b2g2
2517|D|e3g3|8/7k/6p1/3qB2p/1Pb2P2/2Pp2QP/6PK/8 b - -|d3d2 f4f5 g6g5
2517|acfq7|b5c6|3Rr2k/4P1pp/1pq5/4R3/8/2P3P1/3K3P/8 w - -|e5f5 g7g6 d8e8 c6e8 f5f8 h8g7 f8e8
2517|gD1|h3h4|8/7p/8/2k2pp1/4p2P/1PK3P1/5P2/8 b - -|f5f4 b3b4 c5d5 h4g5 e4e3 g5g6 h7g6 c3d3 e3f2 d3e2 f4g3
2517||e3d4|r2q1rk1/pp4pp/3b1pn1/1Bp1p3/3BP3/2NP1RQ1/PPP3PP/R5K1 b - -|e5d4 b5c4 f8f7 g3f2 d4c3
2517||h2h4|8/8/8/p1ppk1p1/5p1P/PP1K2P1/5P2/8 b - -|g5h4 g3h4 e5f5 d3c3 f5g4
2518|MxPrs|b2h2|r6k/8/b2bQPP1/4p1P1/5q2/8/P6r/K6R w - -|g6g7 h8h7 g7g8q a8g8 e6f7 h7h8 f7h5 h2h5 h1h5
2518|kc|f1g1|4r1k1/2N3pp/4q2b/8/7P/1P3P1b/P4Q2/3R2KR b - -|e6g6 g1h2 e8e2
2518|v|c5c7|r7/PqQ2ppk/4p2p/8/3Pb3/8/6PP/R1R4K b - -|b7b2 c1g1 e4g2 g1g2 b2a1 g2g1 a1a7 c7a7 a8a7
2519|D5|g4h2|8/8/6p1/8/8/4pk2/2K4N/8 b - -|f3g3 h2f1 g3f2
2520|1|g7f6|8/8/3k1p2/pp2p1P1/1p4K1/1P6/P7/8 w - -|g5f6 d6e6 g4g5 e6f7 g5f5 e5e4 f5e4
2520|2s|h8h4|r2qkbn1/1p3pp1/p3p3/3pP3/5Q1r/1BN1B3/PPP4P/2K4R w q -|b3a4 b7b5 c3b5 h4f4 b5c7 e8e7 e3c5 d8d6 e5d6
2520|M|b7b8q|1Q6/6pk/2P1N2p/4Qp2/5K2/4P2P/5Pr1/3q4 b - -|g2f2 f4g3 d1g1 g3h4 g7g5 e6g5 g1g5
2520|q|f8b8|1r4k1/3R2p1/1q3p1p/2p1pP2/2Pb4/1P1Q3P/6PK/8 w - -|d3g3 g7g5 g3f3 e5e4 f3h5 b6c7 d7c7
2520|vd|h8d8|2kr4/pp3pp1/3rp2p/3q4/3n4/3Q4/PP3BPP/R2R2K1 w - -|d3c3 d5c6 d1d4 c6c3 b2c3
2521|afs|d3d7|6k1/3q3p/pp3R2/4p1P1/1P2p1NK/P7/8/8 w - -|f6g6 g8h8 g6g8 h8g8 g4f6 g8f7 f6d7
2521|gc|f6b2|2r1nrk1/1p4pp/p2p4/5b2/8/P4N1P/1q2BPP1/2RQR1K1 w - -|d1d5 g8h8 d5f5 f8f5 c1c8
2521|kD|c6a6|1rk5/p1p1q1pp/Q7/2bP4/8/1PP1rN2/P4KPP/RN2R3 b - -|c8d8 f2f1 e3e1 f3e1 e7e3 e1d3 b8b6
2521|ms|a7a6|r4rk1/1ppq1pp1/p1nbp2p/8/2BPN3/8/PPP1Q1PP/3R1RK1 w - -|e4f6 g7f6 e2g4 g8h7 f1f6 f8g8 c4d3
2521||f6d5|r2q1k1r/ppp2pp1/4b2p/3n4/5B2/2N2Q2/PPP2PpP/R3R1K1 w - -|a1d1 d5f4 d1d8
2522|MkarsO|h7g8|5rk1/8/2P3pP/3pB1P1/2nP4/1b6/rb6/1K2RR2 w - -|h6h7 g8h7 f1f7 f8f7 e1h1 h7g8 h1h8
2522|d|e5e4|3q1r2/1p1b1p2/p3p3/n2P1p1Q/4k3/r6P/5PP1/3R2K1 w - -|h5e2 e4f4 e2d2 f4e5 d2d4 e5d6 d5e6
2522|q1|a4a5|8/8/pp6/P3k3/1P3p2/2P2K2/8/8 b - -|b6b5 c3c4 b5c4 b4b5 c4c3 b5b6 e5d6 b6b7 d6c7 b7b8q c7b8
2522|q4|e6f5|8/8/p5p1/1pp1kbK1/3p3P/P2B4/1PP5/8 w - -|d3f5 g6f5 h4h5 e5e6 h5h6 e6f7 g5f5
2522||b2d2|5rk1/pp4pp/2p5/3r4/5pQ1/7P/P2q1PP1/1R2R1K1 w - -|e1e7 d2d4 b1b7 d4d1 g4d1 d5d1 g1h2
2523|MasW|e6f5|6Q1/2qr4/p4p2/4rk2/5p2/P1P2R1P/1P4PK/8 w - -|f3f4 f5f4 g8g3 f4f5 g3g4
2523|Pq1|d4d3|8/8/5p2/4p2p/4P2P/3k1KP1/8/8 w - -|g3g4 h5g4 f3g4 d3e4 h4h5 f6f5 g4h3 e4d3 h5h6 e5e4 h6h7 e4e3 h7h8q
2523|Pr|d1d4|8/1p6/p5p1/4kp1p/3Rb3/1P2K1PP/P7/8 b - -|h5h4 d4d8 h4g3 d8e8 e5f6 h3h4 f5f4 e3f4 g3g2 e8e4 g2g1q
2523|aD1|g6g5|8/8/3kpp1p/1p4pP/1P1PKPP1/8/8/8 w - -|f4f5 d6e7 f5e6 e7e6 d4d5 e6d6 e4d4
2523|s1|e3f3|8/8/2p1k3/1p1pp1p1/pP4P1/P1PP1K1P/8/8 b - -|c6c5 b4c5 d5d4 c3d4 b5b4
2525|3|b5b4|8/2k2K2/8/r5P1/1p6/8/8/1R6 w - -|g5g6 c7d6 b1b4
2525|D|e7g5|4k2r/2p2pp1/p1N4p/2b1P1q1/4P3/1P6/1PP2PPP/3RK2R w Kk -|f2f4 c5f2 e1f1 g5h4 d1d8 h4d8 c6d8
2525|qD1|d3e3|8/1p6/1p2p1p1/1P1k4/6P1/4K2P/P7/8 b - -|g6g5 e3f3 e6e5
2525||e2c4|8/8/2p3k1/1p2Pp2/p1BPpp1P/P1P4K/1P6/8 b - -|b5c4 h3g2 f4f3 g2g3 f5f4 g3f2 g6f5 h4h5 f5g4 e5e6 e4e3 f2f1 g4g3 e6e7 e3e2
2525||g7f6|1rbq1r2/3pkn2/p4Q2/1p2bPpB/3B4/2N5/PPP5/2K1R2R b - -|e7f6 c3d5 f6f5 h1f1 e5f4 d5f4 g5f4
2527|Ms|h1d1|5r2/1Q2b1p1/1B1pk2p/8/PP2p3/3q1PK1/6PP/2RR4 b - -|f8f3 g3g4 f3g3 h2g3 d3e2 g4h3 e2h5
2527|gc|h7g6|5rk1/5pp1/p2pr1p1/2p1pR2/Pp1qP3/1Q1P4/KP6/5R2 w - -|f5f7 f8f7 b3e6 b4b3 e6b3 d4a4 b3a4
2527||a5a4|1r4k1/7p/6pb/8/RP2p3/P2p4/5PPP/R5K1 b - -|e4e3 f2e3 h6e3 g1f1 b8f8
2528|zqD1|a6a5|8/8/1p2p1k1/pP4P1/2K5/8/P7/8 w - -|c4d4 g6f5 a2a4 e6e5 d4d5 e5e4 g5g6 e4e3 g6g7
2528||e3f3|r4rk1/pppbqpbp/3p2p1/3P4/2P1PPn1/P1NB1Q2/1P4PP/R1B2RK1 b - -|g7d4 g1h1 g4h2
2529||e5f6|r5k1/1pq2pp1/2p2b1p/pbQ5/4B3/B3P1P1/5P1P/1R4K1 w - -|c5f5 g7g6 f5f6
2529||f1h1|1r5r/p1N1kp2/R7/8/6p1/5nP1/PPP2PK1/7R b - -|h8h1 c7d5 e7f8 g2h1 b8b2
2529||f5e4|r1bq1rk1/pp2b2n/2npp2Q/2p5/2B1p1PP/2NP1N2/PPP2P2/2KR3R w - -|h6g6 g8h8 f3g5 e7g5 h4g5
2530|acs|a4a3|r5kb/4qp2/2bp2p1/2pB4/4P1P1/p4P2/1nPQ4/1K1R3R w - -|h1h8 g8h8 d2h6 h8g8 h6g6 g8f8 g6h6
2530|hD|d1f1|7k/2N2qp1/p2p2n1/P1p3bp/Q1P5/6BP/P3rPP1/5RK1 b - -|f7c7 a4d1 c7e7
2530|q|c2g6|3r1r1k/5Ppp/p1n1Q1q1/1p6/8/P7/6PP/4RR1K w - -|e6g6 h7g6 f1f3 f8f7 f3f7
2530||c3b3|8/8/1N6/6p1/5k2/PR2n2P/1P3rPK/8 b - -|f2g2 h2h1 g2e2 b3e3 f4e3
2531||a6c8|2B5/8/3k4/pK3p1p/P4Pp1/6P1/7P/5n2 b - -|f1h2 b5a5 h2f1 c8f5 f1g3
2532|4|c1h6|8/8/3k1p1B/1p2pP1p/4P2P/P1b5/8/3K4 b - -|d6c5 d1e2 c5d4 e2f3 c3e1
2532|er3|d7e7|7R/4k2P/8/8/2p1P3/1p5r/1K6/8 w - -|h8b8 h3h7 b8b7 e7f6 b7h7
2532|fs|c6c7|q7/1NPQ1pkp/6p1/4p3/3b4/6P1/5P1P/6K1 b - -|a8a2 d7d4 a2b1 d4d1 b1d1 g1g2 d1d5
2532|g|h8d8|r2r4/2k3pp/3nRb1n/1p3p2/1Pp2P2/N4P2/P1K4P/2BR1B2 w - -|d1d6 d8d6 a3b5
2532|p|c3d5|r3r1k1/pppnRppp/1q3n2/3N4/3P1p2/5N2/PPP3PP/R1BQ2K1 b - -|f6d5 e7d7 d5f6 d7f7 g8f7
2533|z3|d6d7|8/1R1r4/4kp2/8/5PK1/8/8/8 w - -|f4f5 e6d6 b7d7 d6d7 g4h5 d7d6 h5h6 d6d5 h6g7 d5e5 g7g6
2533||b5c4|1r6/6pk/3br2p/2p1Np1q/2QP1P2/2P1B1Pb/1P5P/R3R1K1 b - -|d6e5 d4e5 b8b2
2535||c5e7|r2r2k1/pp2bppp/2n1bq2/8/1P1pB3/P4N2/3N1PPP/R2QR1K1 w - -|b4b5 c6a5 d1a4 b7b6 e4a8
2537|zq1|f5f4|8/8/1p6/p1k3pp/2Pp1p2/1P1K1P1P/P5P1/8 w - -|a2a3 h5h4 b3b4 a5b4 a3b4 c5b4 d3d4
2537||c3d5|r2q1rk1/pp1n1ppp/4bn2/b2Np3/2B3P1/P2P1Q1P/1PPBNP2/R3K2R b KQ -|a5d2 e1d2 e5e4
2537||d1d5|5r2/2R1Qpk1/p3p2p/3RP3/1q2b1p1/NP2P1P1/P4PP1/6K1 b - -|b4e1 g1h2 e1f1 f2f3 g4f3
2538|Maqs|f8e8|r1bqr1k1/p3b1p1/1ppp1nP1/4pP2/2P5/4B2Q/PPB3P1/2KR4 w - -|d1h1 g8f8 h3h8 f6g8 h8g7 f8g7 h1h7 g7f6 h7f7
2538|dc|e6b3|r4k1r/ppp3p1/3p3n/2b1p1N1/3nP3/1B1P4/PPP2PP1/RNB2RK1 b - -|d4e2 g1h1 h6g4 g5h3 c5f2 f1f2 g4f2
2538|dfr|c5d4|4r3/3knQ2/p2q3p/1p1P2p1/3b4/P1N4P/1PP3P1/4R2K w - -|c3e4 d6d5 e4f6 d4f6 e1e7 f6e7 f7d5
2538|z|d7e7|4b3/4k1p1/2p5/1p2P2P/1P2KN2/8/8/8 w - -|e4d4 e7d7 d4c5
2539|cfr|g5g6|r1b4k/ppppr3/6q1/4n3/3Q4/2P5/P5PP/R4R1K w - -|d4h4 e7h7 h4d8 g6g8 f1f8
2540|Mr|g7f6|5r2/1bp5/p2p1k2/1p5Q/3qP3/1B1P1r2/2Pb3P/6RK w - -|h5h4 f6e5 h4e7 e5f4 e7g5
2540|dc|f2d4|r4rk1/pp2bp2/2p5/4P1p1/3q4/7P/PPQB2RK/8 w - -|d2g5 d4e5 g5f4 e5g7 f4h6
2541|3|a2a4|4r3/8/p2kppp1/1pR5/P1pP1PP1/6KP/1P6/8 b - -|e6e5 f4e5 f6e5 a4b5 a6b5 c5b5 e5d4
2541|xf|a8c8|2rr2k1/5ppp/p1n2b2/1p6/1q6/4BN2/PP2QPPP/2R1R1K1 w - -|e3b6 d8f8 b6c5 c6d4 f3d4 c8c5 d4c6 c5c6 c1c6
2542|Mkrs|b4c3|N1b4r/3k1p1p/3p3b/p3p3/3nq3/N1K5/PPP3PP/R2Q1B1R b - -|d4e2 f1e2 e4b4 c3d3 b4d4
2542|Mvacfs|b7c6|6r1/p5p1/2QP2k1/2P2q2/6p1/P2P4/1B3Ppr/R2BR1K1 b - -|h2h1 g1g2 h1h2 g2h2 f5f2 c6g2 g8h8
2542|s|g1h1|k5rr/1b1p1R2/pp2p3/2q5/4Pb2/2N2N2/PPP3PP/3RQ2K b - -|f4h2 f3h2 c5h5 e1g1 h5f7
2542|v|f8g7|rn1qk2r/1b4bp/p3p1p1/1pppn3/8/2NP2PN/PPP1Q1BP/R1B2RK1 w kq -|c1h6 g7h6 e2e5
2543|D|f4f5|3N4/5p2/6p1/2p1PPP1/8/1b6/2r1RK2/1k6 b - -|c2e2 f2e2 c5c4
2543|acs|b1c2|6k1/p4p2/3pnqp1/8/8/1r2BP2/1pQ2K2/4R2R b - -|f6f3 f2f3 e6d4 f3e4 d4c2
2543|q1|h6h5|8/1p6/2k3p1/p1Pp3p/3K2P1/1P2P3/7P/8 w - -|g4g5 c6b5 d4d5 b5b4 e3e4 b4b3 e4e5 a5a4 e5e6 a4a3 e6e7
2543|q|d6h2|2kr3r/1p3ppp/p1n1q3/1B1P4/2R5/2P5/P5Pb/R1BQ2K1 w - -|g1h2 a6b5 c4d4 e6d6 c1f4
2543||h4g3|6rk/3bb1q1/p3p3/3pN2p/2p5/2P2QpP/P4PB1/4R1K1 w - -|e5f7 g7f7 f3f7 g3f2 f7f2
2544|D6|e5f4|8/1p5p/p1p4k/6p1/2P2qPP/7K/P2Q4/8 w - -|d2f4 g5f4 c4c5
2544|D|a5a4|8/8/2b4p/2p2Np1/ppPp1kP1/1P1P3P/P4K2/8 w - -|f5e7 c6e8 b3a4 f4e5 a4a5
2544|ads|c8b8|1k6/Rpprrp2/7p/1q2b1p1/8/PP2BQ1P/5PP1/2R3K1 w - -|c1c5 b5b3 a7a8 b8a8 c5a5 a8b8 e3a7 b8c8 f3b3
2544||e7g6|r3k2r/pp3ppp/4b1nq/3PQ3/2B2P2/8/PP4PP/2KR3R w kq -|c4b5 e8e7 e5c7 e7f6 c7c3
2545|k|h6g7|3r1rk1/1pb2pB1/p2qp3/8/3nQ3/5N1P/PP3PP1/2R1R1K1 b - -|d4f3 e4f3 d6h2 g1f1 d8d2 g2g4 c7b6 e1e2 d2e2 f1e2 g8g7 f3g3 h2g3
2546|Mcrs|a1g7|r1bq1k1r/3pn1bp/p1pN2pB/5p2/1PP5/5Q2/P4PPP/4KB1R w K -|f3c3 g7h6 c3f6 f8g8 f6f7
2546|c4|g3h2|3b4/8/1p6/pP1PpP1k/P2pP3/5K1b/7B/7B b - -|h3g4 f3f2 d8h4 h2g3 d4d3
2546|q1|g3g4|8/8/8/1pk2K2/6P1/8/8/8 b - -|b5b4 f5e4 b4b3 e4d3 c5b4 g4g5 b4a3 d3d4 b3b2
2546|qD1|c3b3|8/8/6p1/1p2kp1p/1P2p2P/1K2P1P1/5P2/8 b - -|f5f4 g3f4 e5f5 b3c3 f5g4 c3d4 g4h4 d4e4 h4g4 e4d3 g4f3 e3e4 f3f4 d3d4 h5h4 e4e5 f4f5
2546|q|g7g8|r4rk1/pp3p1p/2p2Qq1/4P1p1/1P1P4/2P5/P6R/5RK1 w - -|f1f5 g6f6 e5f6 g8h8 f5f3 g5g4 f3f5 f8g8 f5h5
2547|kh|g1g7|2rq1rk1/pbNp1pRp/1p1Pp3/8/8/3B4/P4P1P/2RQK3 b - -|g8g7 d1g4 g7h8 g4d4 f7f6 d3h7 f8f7 h7g6 f7g7
2548|2c|e4d3|r1b2rk1/p4p1p/2p2qP1/3p4/8/3p2R1/P1P2PP1/3QR1K1 w - -|g6f7 g8h8 e1e8
2548|q4|g3f4|8/2B5/2K1k3/7p/5P2/4bP2/8/8 b - -|h5h4 f4f5 e6f5
2549|3|e6e7|8/4R2p/8/3P1p1k/4pP2/7P/r7/6K1 b - -|h5h4 e7g7 a2d2 d5d6 d2d6
2549||d7e5|5k2/5p2/1q1p3N/pb1Pn1N1/1p2P3/1P4KP/2Q2PP1/b7 w - -|c2c8 b5e8 h6f5
2549||g8h7|4r3/ppp4k/3P2q1/2P5/2Q1p1p1/1P3r1p/1B2RPP1/6K1 w - -|d6d7 e8f8 e2e4 f3f2 e4e7
2549||h2h4|8/5p1k/1b4pp/pp6/2b1Q2P/P7/3r1PP1/2R3K1 b - -|b6f2 g1h1 d2d4 e4d4 f2d4
2550|D3|h4h3|8/8/7R/2k5/6K1/5P1p/8/7r w - -|h6h3 h1g1 g4f5 g1g8 h3h6
2550|Ds|c3d3|8/3r4/5B2/1p1k1p2/1K4pp/P2R4/8/8 b - -|d5e6 d3d7 e6f6
2550|f|f6g7|rnbqk2r/pppp2Pp/8/2b5/2B5/5p2/PPPP2PP/RNBQK2R b KQkq -|d8h4 g2g3 f3f2 e1f1 h4h3 f1e2 h3g4
2550|qD7|a2a1q|8/5P1K/2p5/8/8/2k3P1/1R6/q7 w - -|b2f2 a1h1 h7g7
2550|q|f6f5|6r1/p2p2P1/4p1PB/1k1b1p1P/1Pp5/P1K5/8/8 w - -|h6f4 g8g7 h5h6 e6e5 h6h7
2550|r3|d2e2|2r5/2P5/6p1/8/2R2p2/1P4k1/1P2K3/8 b - -|f4f3 e2e1 c8e8 e1d2 f3f2
2550|zq1|f2f3|8/5p2/5kp1/7p/5P1P/5KP1/8/8 b - -|f6f5 f3f2 f5g4 f2g2 f7f6 g2f2 g4h3 f4f5 g6f5 f2f3 h3h2
2550||a1c1|rb4k1/pp4pp/4p3/1N1pn3/4Pq2/8/PP2BPK1/2RQ1R2 b - -|f4g5 e2g4 e5g4 c1c8 g8f7
2550||h4h5|2rr2k1/q4ppp/2n5/5P1P/1PBPP3/p1P5/P1K1Q3/6RR b - -|c6d4 c3d4 d8d4
2551||f4g3|8/6P1/5KN1/7p/8/1b4k1/8/8 w - -|f6g5 g3f3 g5h5
2552|5|c5e6|8/ppp2p1K/4nk1P/5p2/2P2P2/4PP2/8/8 w - -|h7g8 e6f8 g8f8 f6g6 e3e4
2552|D3|c5c4|8/8/p7/1p1p1pkp/1RrK4/2P2P2/P5PP/8 w - -|b4c4 d5c4 g2g3
2552|Mas|c2f2|3Q4/6p1/4p3/p2pkp2/3R4/1P2P2P/q4rP1/6K1 w - -|d4d5 e5e4 d5e5 e4e5 d8d4
2552|dfr|f7e6|1k1r1r2/pp6/4Q2p/1P1nP3/3N3b/1P6/4K2P/2R4R b - -|d5f4 e2e3 h4f2 e3f2 f4e6
2552|fs|a2a3|1kr5/1pp3qp/p7/3n4/1n2Nb2/PP4P1/2P3QP/1K1RR3 b - -|c8e8 g2f3 e8e4 e1e4 d5c3 f3c3 g7c3
2552|qD1|g6f5|8/8/5p2/1p3pp1/2k4P/4K3/8/8 w - -|h4h5 f5f4 e3d2 b5b4 h5h6 b4b3 h6h7 b3b2 d2c2
2553|7|a5a6|7k/6p1/PQ5p/8/4p3/2P3P1/1P1r1r2/2K5 b - -|e4e3 b6e3 d2e2 e3f2 e2f2
2554|4|c8b7|8/1b2k2p/4p3/2P2pPP/2KP4/4P3/8/8 w - -|c4b5 b7f3 h5h6 f5f4 e3f4
2554|qD|g2h3|8/5ppk/1Q2p2p/P7/1N6/5PPK/4q2P/8 b - -|e2f1 h3g4 g7g5 b6b7 h7g6
2554||e1e2|1r1q2k1/pr4p1/2p3bp/2Pp4/3B4/P1Q2PP1/1P2R2P/2KR4 b - -|b7b3 c3e1 d8g5 e1d2 g5f5
2555|1|g3g4|8/8/5kp1/p1pp3p/P4KPP/1PP5/8/8 b - -|h5g4 f4g4 f6e5 g4f3 d5d4
2555|D|c3a3|1R6/3N2pk/p7/4pPbp/3pP3/r4P2/4K3/8 w - -|d7f8 h7h6 f8e6 d4d3 e2f1 a3a1 f1g2
2555|dr|d6f7|8/p4N1k/1p4p1/2p1bpq1/8/P1P1PpN1/1P3P1K/3Q4 b - -|e5g3 f2g3 g5h5 h2g1 f3f2 g1f2 h5d1
2555||b7d7|3r3k/3q1pR1/p6p/3p1N2/1p6/5Q1P/P4PK1/1r6 w - -|f3g4 d7f5 g4f5 h8g7 f5b1
2557|McsO|d7c5|r1b2r2/5pR1/2pN1k1B/qpn1p3/7N/1B6/2PR1P1P/3K4 w - -|d6e8 f6e7 h4g6 e7e8 b3f7 f8f7 g7g8 f7f8 g8f8
2558|f|d8c7|6k1/2q1rpb1/1pQ4p/p1pP2p1/P1P5/1Pn2N2/3R1PPP/6K1 w - -|c6a8 g8h7 d5d6 c7b7 d6e7
2558||e7f6|4r1k1/5pbp/4nBp1/8/2P2R2/6PP/1r4B1/4R2K b - -|b2g2 f6g7 g2g3
2559|afs|e6d5|4r2k/p5p1/3b3p/3B1pq1/3Pn3/1P5P/P4PP1/2RQ1RK1 b - -|g5f4 g2g3 e4g3 f1e1 e8e1 d1e1 f4c1 e1c1 g3e2 g1f1 e2c1
2559|ks|b6d8|r2q1r2/pp1bb1kp/2n1p1p1/3pP3/3P3N/2N1P3/PPB3P1/1R1QK2R w K -|h4g6 h7g6 h1h7 g7g8 d1g4
2559||c4c5|k1r3r1/1p1R4/p1nR4/2Q1ppq1/7p/1PP3PP/P3N3/K7 b - -|c6b8 c5d5 b8d7
2560|Mas|d4d3|6r1/1pp2N2/p1n5/7R/5p1b/3p1P1k/PPb4P/4R2K w - -|e1e6 d3d2 h5h4 h3h4 e6h6
2560|d|g6g5|2r5/6p1/1q5p/6k1/1p1nQ1P1/5P2/PP5P/4R2K w - -|h2h4 g5h4 g4g5 h4h5 e4g4
2560|pq|b1a1|1q3rk1/6bp/5pp1/3p4/Q2P2PP/PrP5/1P6/K1B3RR b - -|b8b7 g1e1 g8f7 c1f4 f8a8 a4a8 b7a8
2560|q|e5d5|3r4/1p4k1/2p1R1bp/pPPq2p1/P1Qpp1B1/6P1/6PP/6K1 w - -|c4f1 d5e6 g4e6
2560||f5e4|rn2k2B/pp2np1p/2pq3b/7Q/2B1bp2/3P4/PPP3PP/5R1K w q -|c4f7 e8d8 d3e4
2561|kf|e4f2|2kr1b1r/1p3pp1/2p4p/3pB2P/q7/2PQ4/1P2NnP1/1K1R3R w - -|d3f5 d8d7 d1d4
2561|mkD|f3g4|5rk1/1b3rpp/1R5q/1Pp1Q2n/2P1PpP1/8/1B2B1PP/3R2K1 b - -|f4f3 e2f3 h6e3 g1h1 f7f3 e5e6 g8h8
2561|v|e6a2|3r3r/1p3k2/p2p2p1/6R1/4p3/6Q1/q1P2PK1/3R4 w - -|g5g6 h8g8 d1d6 d8d6 g6g8
2562|D3|d6c7|8/2kr1p2/R1p4p/P5p1/8/5KP1/7P/8 w - -|a6a7 c7d6 a7d7 d6d7 g3g4
2562|D5|e5f4|8/8/4n1KP/6P1/5k2/8/8/8 w - -|h6h7 e6f8 g6f7 f8h7 g5g6 h7g5 f7e7 g5f3 g6g7
2562|Mf|g8f8|5k2/p4Bb1/6P1/8/P1pq4/5Q1K/5r2/R1n5 w - -|f3a3 d4d6 a3d6
2562|g|d8f8|r4qk1/pp2n1pp/1bp5/3pNr2/3P2Q1/2N5/P4PPP/R3R1K1 w - -|e5d7 f8d8 d7b6 a7b6 e1e7 d8e7 g4f5
2562|zq1|g2g3|8/5pp1/p7/7p/kPK1P2P/6P1/8/8 b - -|f7f6 c4c3 a4a3
2562||g8h8|7k/2pq2p1/2p1p2p/p1P5/P1Q5/4P3/1r4PP/5RK1 w - -|f1f8 h8h7 c4e4 g7g6 e4f3 b2b1 g1f2 d7d2 f2g3
2563|D|a1c1|8/8/8/1k6/3pK3/2b1p3/8/2R5 b - -|b5c4 e4f3 c4d3 c1d1 c3d2
2563|D|f8c5|r1r3k1/pb3pnp/4p1p1/2bpP3/1q1P1BP1/5N2/PPQ2P1P/2RR2K1 w - -|a2a3 b4c4 c2d2
2563|M|g4h5|r3k2r/pp2bppp/2n5/2pp3P/7q/P1NP4/BPPK3P/R1BQ2NR b kq -|h4f4 d2e1 e7h4 e1e2 c6d4
2563|zqD1|e4e3|8/p7/1p3k2/8/5Pp1/P3K3/1P6/8 b - -|f6f5 a3a4 a7a6 a4a5 b6b5
2564|M2f|f3g5|2rq2k1/1p3r2/4p2Q/n2p2NP/p2Pb3/P7/1PP1BP2/2KR2R1 b - -|c8c2 c1b1 c2c1 b1a2 e4b1 a2a1 a5b3
2564|Ms|g8h7|4n3/5Qpk/p3p2p/1b1pNp1N/1b1P1P1P/4q3/6PK/8 w - -|f7g7 e8g7 h5f6 h7h8 e5f7
2564|afs3|d7a7|8/r3kp2/2R3p1/3PK2p/5P1P/8/8/8 w - -|c6c7 a7c7 d5d6 e7d7 d6c7
2564|a|a4c5|Q7/3bk1p1/2p3q1/2Npr3/8/1P4P1/P1P3K1/5R2 b - -|e5e2 f1f2 e2f2 g2f2 g6c2
2564|g|c5e4|r2q1rk1/pb2ppbp/1p1p1np1/8/2PBnP2/2NB3P/PP2N1P1/2RQ1RK1 w - -|d3e4 b7e4 d4f6 g7f6 c3e4
2564|qD5|c6d5|8/8/8/1p1k3K/1P4PP/8/3n4/8 w - -|h5g6 d2f3 h4h5 f3e5 g6f5
2564||f1g1|5rk1/5bp1/pp1p3p/2pPn3/1PP3Pq/P2BQ2P/7K/4R1R1 b - -|f7g6 d3f5 g6f5 g4f5 f8f5
2565|D5|c4c3|8/8/8/2kn1P2/6PP/P1p5/3K4/8 w - -|d2d3 d5e3 d3e3 c5c4 f5f6
2565|Mr|h2g3|6rk/p3Qp2/5p2/3p4/3Pp3/2P3Pq/PP1NR3/R5K1 b - -|g8g3 g1f2 g3g2 f2e1 g2g1 d2f1 g1f1 e1d2 h3d3
2566|k|d6a6|2kr1r2/3p1pQ1/R3p3/pNq4P/P1p1PP2/2Pn4/1P4P1/1K5R b - -|c5f2 b5d6 c8c7 d6c4 d8b8
2566|v|e5g6|2r5/1Qq3pk/R1P1ppNp/2P3b1/3P2P1/4P2P/4BK2/8 b - -|c7h2 f2e1 h2g1 e1d2 g1e3 d2c2 e3e2
2566|z1|f3g2|8/5p2/8/5k1p/5P2/6P1/6K1/8 b - -|f5g4 g2f2 g4h3 f4f5 h3g4
2566||c4a5|1r4k1/3qpp1p/3p2p1/N1pP4/Nr2PP2/1P1Q2P1/6KP/1R6 b - -|d7b5 d3b5 b8b5 a5c6 b4a4
2567|vc|a4e4|2r2r2/p4kpQ/2b1pp1R/1p1pP3/4qP2/P1P5/1P4PP/R5K1 w - -|h6f6 f7e8 h7g7 f8f6 e5f6 e4e3 g1h1
2567|vs|a4g4|2r2r2/1b1k1B2/p3pQ1p/Bp1pP3/6q1/8/5PPP/1R4K1 w - -|a5b4 g4b4 f6e6 d7d8 e6b6
2567|zq1|c5d5|8/8/7p/3k4/p1p3P1/P3K3/5P2/8 w - -|f2f4 d5c5 e3e4 c4c3 e4d3
2568|D3|b4b5|8/1p6/p7/PP4k1/2P4p/3PKRr1/8/8 b - -|g5g4 f3g3 h4g3 c4c5 g4h3
2568|k|d7f6|6k1/5p1p/b3pnpP/3p4/p2p1B2/q2P1QP1/1rr2P2/2R1RBK1 w - -|c1c2 b2c2 f4c1 a3e7 c1g5
2568|zq3|e1e3|8/8/5p1p/4pk2/7P/1r2RKP1/5P2/8 b - -|b3e3 f3e3 f5g4 e3e4 h6h5 e4d5 g4f3
2568||a6b7|3rr3/1b1q1k2/5ppp/p2P1p2/2p2P2/2P2NQP/P5PK/3RR3 w - -|e1e6 b7d5 f3e5 f7e6 e5d7
2569|6|h4h5|8/5pk1/7p/p2P2pq/1p6/3Q4/6P1/6K1 w - -|d5d6 h5h4 g2g3 h4g4 d6d7 g4d7 d3d7
2569|7|g5f5|5k2/2KR4/2p1R3/1p2pq2/8/7P/8/8 w - -|e6h6 f8g8 h6c6
2569|Ms|f3g5|5rk1/2q1r1p1/p5QB/1pp3N1/3pn3/1P4bP/P1P3P1/R4R1K b - -|f8f1 a1f1 e4f2 h1g1 g3h2 g1f2 c7g3
2569|fDs|d1b3|r5k1/p2q1r1p/3P4/2Q1p3/4Pnp1/1B6/P4P1P/1R2RK2 b - -|g4g3 b3f7 g8f8 f2g3 d7h3 f1f2 f4d3 f2g1 d3c5
2569|is|e8e7|2r4r/3bkpQ1/4p2P/3p4/5N2/4q3/2p3BK/5R2 w - -|f4d5 e6d5 g7f6 e7e8 f6h8 e8e7 h8f6
2569|z1|e3e2|8/5p2/5P1p/3k3P/4p1P1/8/4K3/8 b - -|d5e6 e2e3 e6e5 g4g5 h6g5 h5h6 e5f6 e3e4 f6g6
2570|1|e5e6|8/8/4P1k1/pppp3p/5K2/PPP3P1/8/8 b - -|g6f6 e6e7 f6e7 f4e5 d5d4 c3d4 c5c4
2570|Ds|a6c7|r2qkb1r/ppn1p1p1/2P2n1p/4pb2/2B1p3/P1N1B3/1PP2PPP/R2Q1RK1 w kq -|c6b7 a8b8 e3a7 d8d1 a7b8 d1d8 b8a7
2571|D1|d6c6|8/8/1pk4p/3p1p2/PP2pP1P/4P3/4K3/8 w - -|e2d2 d5d4 e3d4 c6d5 d2c3
2571|fhr|c1e3|r3kb1r/5ppp/p1p2n2/2p1N3/3qP3/2NPB2P/PPP5/R2Q1RK1 b kq -|d4e3 g1g2 e3g5 e5g4 h7h5 d1c1 g5g6
2571|fs|c4d2|r4rk1/p1p2pp1/2n1q3/1pb5/4bB2/2Q2N1P/PP1NB3/2KR3R b - -|c6b4 d2e4 b4a2 c1b1 a2c3
2571|zD1|e6e7|8/4k1p1/7p/5pPP/5P2/2K5/8/8 w - -|g5h6 g7h6 c3c4 e7d6 c4d4
2571||e7d8|2rk3r/3n1pp1/3Qp2q/1p1pP3/b5p1/5NP1/R2N1P1P/1R4K1 w - -|a2a4 g4f3 a4h4 h6h4 g3h4
2572|D6|c5d4|8/1k6/2p2p2/1p2pP2/3qP3/1P1Q4/1K6/8 w - -|d3d4 e5d4 e4e5 b7c7 e5f6 c7d8 b3b4
2572|kP7|e4e3|8/1p1P4/p3k1p1/2P2p2/6p1/4p1P1/q7/2RR2K1 w - -|d1d6 e6f7 c1f1 e3e2 d7d8q
2572|zD1|g3g4|8/7p/pp6/3k1p2/1P1p2P1/1P1K3P/5P2/8 b - -|f5g4 h3g4 d5e5 g4g5 b6b5
2572|zq4|h6h5|8/2k3p1/2pb1p2/p1B2P1p/3K3P/PP3P2/8/8 w - -|c5d6 c7d6 f3f4 c6c5 d4c4 d6c6 a3a4 c6d6 c4b5
2573||f6d5|r1b1k2r/pp2bppp/3p4/2pnp2q/2P4B/3BPN1P/P1Q2PP1/R3K2R w KQkq -|c4d5 e7h4 c2a4
2573||h7h5|1R3bk1/5p2/4p1p1/2B1P2p/2p2P2/1pr3PK/7P/8 w - -|c5f8 g8h7 h3h4 b3b2 b8b2
2574|Mvds|g8f6|rnbq3r/ppp3kp/3p1n2/7Q/3bPB2/8/PPP3PP/RN3R1K w - -|f4h6 g7g8 f1f6 d4f6 h5d5 c8e6 d5e6
2574|q1|a2a3|8/5pp1/7p/4P3/p4P2/K4kP1/7P/8 b - -|g7g6 a3a4 h6h5 a4b5 f3g2
2575|D1|f2f4|8/5k1p/5p2/5Pp1/5P2/8/6KP/8 b - -|g5f4 g2f3 f7e7
2575|cs|b7b5|4r2k/p3q1p1/2p4p/1p1n4/1P2p3/PBn1P2P/2P4P/B4RQK w - -|b3d5 c3d5 g1g6 e8f8 g6g7 e7g7 f1f8 h8h7 a1g7
2575||d5e7|2rq1rk1/1p1bnppp/p3p3/8/P7/1B3N2/1P3PPP/RQ1R2K1 w - -|f3e5 e7d5 b3d5 e6d5 d1d5 d8g5 f2f4 g5f4 e5d7 f4e3 g1h1
2576||h8h3|r3k1n1/ppp1b3/2n1b1p1/3p1q2/8/2P1PNBQ/PP3PPP/RN2K2R b KQq -|f5f7 h3h8 e7f6 f3g5 f6g5
2577|D3|a5b5|8/8/3p4/1rk5/1R1p4/PK6/2P5/8 w - -|b3a4 b5b6 b4b6 c5b6 a4b4
2577|Ms|h8e8|4r3/p2r4/PpNp2p1/1PnPpkPp/2P2p1K/5P2/4R3/4R3 w - -|e2e5 d6e5 e1e5 e8e5 c6d4
2577|kfs|h1f1|rn1qk2N/ppp4p/5n1Q/5b2/2p1p3/8/PPPPKbPP/RNB2R2 b q -|e4e3 d2e3 f5d3 c2d3 d8d3 e2f2 f6g4 f2g1 g4h6
2578|D|e1e4|3r2k1/p7/1p5p/1Pq3p1/2P1Rp2/3r3P/P1Q2PP1/R5K1 b - -|d3d2 e4e8 g8g7 c2c3 g7f7 a1f1 f7e8
2578|z1|g1h2|8/8/7p/6p1/6P1/5k1P/7K/8 b - -|f3f2 h3h4 h6h5 h2h3 f2f3 g4h5 g5g4 h3h2 f3f2 h5h6 g4g3 h2h3 g3g2
2579|ac|e8e3|rnbq2k1/pp5p/3p2p1/8/3p4/3BrQ2/PPP3P1/2KR3R w - -|d3c4 c8e6 c4e6 e3e6 f3d5 g8g7 d5e6
2579|cr|g8h7|1Q6/p4p1k/1p2q3/6p1/3Bn3/P3P1P1/2r2PK1/5R2 w - -|f1h1 h7g6 b8g8 g6f5 g8h7 e6g6 g3g4 f5e6 h1h6
2579|h|e4h7|r1bq1rk1/pp3ppB/4p3/b1n5/2P5/P4N2/1P3PPP/R1BQ1RK1 b - -|g8h7 f3g5 h7g8 d1h5 d8d3
2580|afPrs|e6h6|8/8/7R/1p5p/1P1kn3/P4p2/2P5/6K1 b - -|d4e3 h6h5 f3f2 g1g2 f2f1q g2f1 e4g3 f1e1 g3h5
2580|q|e6d5|r7/bpp1n1p1/p2p1k2/3B4/1P1NP3/P1P1BPq1/4Q1Pr/RN3RK1 b - -|a8h8 e4e5 d6e5 e3g5 g3g5
2581|zq|f5f6|8/5p2/p1pK1rkP/1p4P1/8/P7/1P6/8 w - -|g5f6 g6f6 b2b4 f6g6 d6e5 f7f6 e5e6
2582|6|c3b4|8/k7/p1Q5/3p4/1Kp1pP2/P3q1P1/1P4P1/8 b - -|e3b3 b4a5 b3b5 c6b5 a6b5
2582|x|c3d5|r4rk1/1p3b2/p1n2Rp1/2pN3p/8/P2P2qP/BPP1Q1P1/4R1K1 b - -|a8e8 f6f7 g3e1 e2e1 e8e1
2582||g4f3|r2q1rk1/1pp2pbp/p1n2np1/3Np1B1/2P1P3/5bP1/PP3PBP/R2Q1RK1 w - -|d1f3 c6d4 f3f6 g7f6 g5f6
2583|D3|h4h5|8/R7/8/1P2k2P/P2p4/8/1r6/7K b - -|d4d3 a7e7 e5d6 e7e3 d3d2
2583|cf|g8f8|3r1r1k/1R4p1/p1p4p/3pB2q/3PbQ2/1P2P1P1/P4K2/5R2 w - -|e5g7 h8g8 g7f8 d8f8 b7b8 f8b8 f4b8
2583|q|a3b4|5k2/7R/4p1pP/pp3p2/1q3P2/1P2P3/2B2P2/1K6 w - -|h7h8 f8f7 h8c8 b4f8 c8f8
2583||b2b3|4rr2/pp3pk1/2p3p1/3b2b1/3P2P1/1PBB2P1/P4P2/4RRK1 b - -|d5f3 d4d5 f7f6 e1e8 f8e8 d3e4 e8e4
2583||h2e2|2r3k1/1p3ppp/pr6/q3P3/3pbPP1/P2N3P/1PPRR3/2KQ1B2 b - -|c8c3 d3b4 c3a3 d2d4 a3a1
2584|1|e6d6|8/8/3k3p/p2p1pp1/3K4/4PP1P/P5P1/8 w - -|g2g4 f5g4 h3g4
2584|f|d4d3|8/1R5p/4N1kp/3n4/5pPK/3r3P/8/8 w - -|e6f8 g6f6 f8d7 f6e6 d7c5 e6e5 c5d3
2585|D1|c4d4|8/8/7p/6pk/3K4/2P5/1P6/8 b - -|h5h4 d4e3 h4h3 e3f2 h3h2
2585|Dr|e7d8|3k2r1/1p3R2/1q2p3/p2pP1rp/1P6/P1P2Q1P/8/R6K w - -|f7f8 g8f8 f3f8 d8d7 a1f1
2585|Mds|a7a8q|Q7/2Q3b1/5nk1/8/6p1/2B2p2/1Pq1r1P1/R5K1 b - -|e2e1 a1e1 c2g2
2586|1|h3g4|8/p7/8/2K2k1p/2P2pP1/P4P2/1P5P/8 b - -|h5g4 f3g4 f5e5 g4g5 f4f3
2586||b7c7|1r3r2/2Q2Bkp/p5p1/4Rb2/3p1P2/6Pq/PP5P/4R1K1 b - -|b8c8 c7a7 f8f7
2586||e3g3|8/3k1p2/1P1P2p1/B2K3p/8/6rP/8/8 w - -|d5c4 g3f3 b6b7
2587|3|c1c6|6r1/1kpr4/2Rp4/pP1Pp3/P3Ppp1/5P2/1R2K1P1/8 b - -|g4f3 e2f3 d7g7 g2g4 g7g4
2587|P5|h5f6|8/7p/P4N2/1n3P2/4p3/3k4/5KPP/8 b - -|e4e3 f2f3 e3e2 f3f2 d3d2 f6e4 d2d1 f2e3 e2e1q
2587||c3b1|qr4k1/1b2Qp1p/3p2p1/4P3/2p4P/4B3/2P1N1P1/1n4K1 w - -|e5e6 b8f8 e3h6
2588|2c|c5e6|2k1n1r1/p1q5/Pp2Np1p/3p3b/2P2b2/1P4rP/1B1N1RBK/R3Q3 b - -|g3g2 h2h1 f4d2 e6c7 d2e1 f2g2 h5f3
2588|D|e4e3|1B4k1/3r4/P6p/5p2/8/4pP1P/2P4K/8 w - -|a6a7 d7d2 h2g3 e3e2 g3f2 d2d1 f2e2
2588|s|g3h4|3r2k1/5ppp/8/p1p1Pb2/PqP2P1Q/1B6/1KP3PP/4R3 b - -|d8d2 e1c1 f5c2 c1c2 d2d3 b2c1 b4b3
2589|q3|a6b6|3r2k1/5pp1/1R6/4KP2/1pr5/5P2/P7/1R6 b - -|c4d4 b6b8 f7f6 e5e6 d8b8
2589|vds|g8h7|r3r3/1p3ppk/p1p2q1p/2n2P2/3p1PQ1/2P3R1/PPB2KP1/7R w - -|g4g7 f6g7 f5f6 g7g6 c2g6 f7g6 h1h6 h7g8 g3g6
2590|q|c5c7|q2r1k2/2r2pp1/3P3p/pp6/2p1RP2/P7/1P4QP/3R3K w - -|d1g1 a8e4 g2e4
2591|frs|e4e3|1k2r2r/1b5p/3pB1p1/1Q2b3/3N4/4p1PP/1P3q2/R1B4K w - -|d4c6 b8c7 b5a5 c7c6 e6d5 c6d7 a5b5 d7d8 b5b6 d8e7 b6b7 e7f8 c1e3
2592|D|g6h5|5r1k/R4B1n/3q1b1Q/2p4p/8/1P1P4/5PKP/8 w - -|f7g6 d6d5 g2f1 d5h1 f1e2 h1f3 e2f3
2592|z1|c4c5|8/8/p7/2K3pp/1P2k3/6PP/8/8 b - -|e4d3 g3g4 h5g4 h3g4 d3c3 c5b6 c3b4
2592|zD1|g7g6|8/p7/1p4k1/4p1P1/P1P3K1/8/8/8 w - -|a4a5 e5e4 a5b6 a7b6 g4f4 e4e3 f4e3 g6g5 e3e4
2592|zq1|d3e3|8/6pp/5p2/5K2/5P1P/4k3/6P1/8 w - -|h4h5 g7g6 f5f6 e3f4 h5h6
2592||c6e5|2r2rk1/pp3ppp/4pn1P/3pn3/3P4/2QBBP2/qPP2P2/2KR3R w - -|d4e5 c8c3 b2c3 a2a3 c1d2
2592||e2e3|2k4r/1p1r4/p1pp1pq1/4n3/1P2PP2/2P1Q1B1/P1P3P1/3RRK2 b - -|h8h1 f1e2 g6h5 e2d2 e5c4
2593|ifr|d2d1|2r1N3/5k1p/3p4/pP2p3/4P2Q/5P2/P5q1/R2K3R b - -|g2f3 d1e1 f3c3 e1f2 c3b2 f2f1 b2a1
2593|iq|e6e5|2b1r1k1/5ppp/p1p5/2B1p3/1P1Q4/5P2/q1P3PP/3R2K1 w - -|d4d8 a2e6 c5e7 h7h6 d8e8
2593|qD1|e5e4|8/p6p/8/2pk2P1/P3p2P/3K4/5P2/8 w - -|d3e3 d5e5 h4h5 e5f5 g5g6
2594|D|d3f2|4r1k1/5pp1/p4q1p/1p6/1P1Np1Q1/P3P2P/5nPK/5R2 w - -|g4g3 f2g4 h2g1 f6g5 h3g4
2594||a7a6|r1b1k1nr/1ppq1p1p/p2p2p1/1N2n3/2B1PQ2/2N1P3/PPP3PP/R4RK1 w kq -|c4e6 a6b5 e6d7
2596|as|f2e3|r4k2/5n2/p7/1pp1nN2/2P2BP1/3PK1Q1/PP2B2r/3R3q b - -|e5c4 d3c4 a8e8 f4e5 e8e5 g3e5 h2e2 e3e2 h1g2 e2e3 f7e5
2596|qD1|g5f6|8/7p/5k2/p2p4/P7/1PK5/7P/8 w - -|b3b4 a5b4 c3b4 f6e5 a4a5 e5d6 b4b5
2596||e2f3|r2q1rk1/5pp1/p5np/1p1p3n/2pP2N1/P1N2Q2/BPP2P2/R3R1K1 b - -|d8g5 g1h1 g6h4 f3h3 h5f4
2597|cD|b7b6|r1b1kb1Q/p2p1p1p/1pn1p2B/2q5/8/2P3P1/PP3P1P/3R1RK1 w q -|d1d5 c5e7 d5g5
2597|vas|d2d1|4r1k1/5ppp/p1p5/2pq4/P2p1Pn1/1P1Pr1P1/2P1R2P/2BQR1K1 b - -|g4f2 g1f2 d5f3 f2g1 e3e2
2598|afs|e1e6|5k2/pp1q4/4R3/2pP1N1p/1nP3nP/5pPK/PP3P2/1Q6 b - -|b4d3 b1d3 g4f2 h3h2 f2d3
2598|zq1|a6a5|8/2p4p/2p1k3/ppP3p1/3KP1P1/1P6/P6P/8 w - -|e4e5 b5b4 d4e4 e6d7 e4f5
2599|s4|a4b5|8/8/4k2p/1Kp1b3/2P2pP1/B1P4P/P7/8 b - -|e5d4 c3d4 c5d4
2599||a7a5|r4rk1/1pp2ppp/1b1p2b1/p3p3/3nN1Pq/3PB2P/PPPQ1PB1/2KR3R w - -|e3g5 g6e4 g2e4 d4e2 c1b1 e2c3 b2c3
2600|af|a5a6|6r1/4R1p1/P5k1/3p1p2/1P1B1Pq1/3P3p/5RP1/6K1 b - -|h3h2 g1h2 g4h4 h2g1 h4e7
2600||a7a6|8/1p6/p5K1/P4p2/1P3k2/8/5P2/8 w - -|g6f6 f4e4 f6g5 f5f4 g5g4 f4f3 g4g3 e4d3 g3f3
2600||f5f6|2k5/p6p/1p3Pp1/2b3P1/8/4p1Q1/PP3r2/2K5 b - -|f2f1 c1c2 e3e2
2601|1|e6f6|8/p7/1p3kpp/1P3p2/P2KpP1P/8/4PP2/8 w - -|d4d5 g6g5 h4g5
2601|D|h8h3|8/6R1/3p1p2/2p5/8/5K1r/2r3R1/6Bk w - -|g2g3 h3g3 g7g3 d6d5 g1f2
2601|q|b7b5|6k1/5pp1/p4n1p/1p1B1Q2/3p1P2/3Pr2P/4q1PK/2R5 w - -|d5e4 e3h3 f5h3
2601|s|f3h3|r2q2k1/b1p2p2/p2prn2/1p1Np1B1/1P1nP1P1/PB1P3Q/2P2P2/R4RK1 b - -|f6d5 g5d8 d5f4
2601||e6e5|r1b2rk1/ppp3b1/2n5/3ppqNQ/5B2/2P1P3/PP3PPP/R3K2R w KQ -|e3e4 d5e4 g2g4 e5f4 g4f5
2601||h1g1|8/8/8/6p1/5pk1/3N4/2p3P1/1rR3K1 b - -|g4g3 g1f1 g5g4 f1g1 f4f3
2602|Pq5|d6c8|2N5/P7/1n6/3P4/3K1k2/7p/8/8 b - -|b6a8 c8b6 h3h2 b6a8 h2h1q a8b6 h1a1
2602|dcr|d4d3|2b4k/p3r2P/1p2P3/3p2N1/6Q1/P2p4/1P1qB2P/5K2 w - -|g4d4 e7g7 g5f7 h8h7 e2d3 h7g8 d3h7 g7h7 d4d2
2602|df|f8d8|1r1r2k1/p4ppp/b2qpn2/4N3/2Pp4/5N2/P3QPPP/R2R2K1 w - -|f3d4 a6b7 d4c6 b7c6 d1d6
2602||b7f3|8/4p1kp/pq2Ppp1/1p4P1/1P6/P1r2b2/4QPP1/4R1K1 w - -|g5f6 e7f6 e2d2 f3c6 d2c3
2603|d|c6d4|2r1nrk1/1q1b1ppp/p2p1b2/1p1B1P2/3nN3/P3BQ2/1PP3PP/3R1RK1 w - -|e4f6 e8f6 d5f7 f8f7 f3b7
2603|h5|b5b6|2k5/8/PP3n2/2K3p1/5N1p/8/8/8 b - -|g5f4 c5c6 c8b8 a6a7 b8a8
2603||d3a6|4r1k1/5pbp/Q2B2p1/7q/P2r4/5P2/6PP/3R1RK1 b - -|h5d5 a6b5 d5b5 a4b5 e8d8 d1d4 g7d4 g1h1 d8d6
2604|PD|e4g4|r3q3/pp3Ppk/7p/3Q4/3P2r1/2P4p/P7/2R2RK1 w - -|g1h1 e8e2 f7f8q e2g2 d5g2 h3g2 h1h2 g2f1q f8f1
2604|cs|g6f7|2rr2k1/5bpp/p3Qp2/8/2p1R3/6RP/qP3PP1/6K1 w - -|e6f6 g7g6 g3g6 f7g6 e4e7 a2b2 f6b2
2604|s|g8f7|r2qrn2/pb3kb1/1p2ppp1/2p3P1/5P1Q/2BB3R/PPP3P1/5R1K w - -|g5f6 g7f6 d3g6 f8g6 h4h7
2604|z1|g2f3|8/8/6k1/7p/5p1P/5K2/5P2/8 b - -|g6f5 f3g2 f5e4 g2f1 e4f3 f1g1 f3g4
2604||c5b4|8/8/p6p/1k3P2/1p6/2PK4/1bN5/8 w - -|f5f6 b4b3 c2b4
2604||f5f7|r1b2q1k/pp3rb1/2n1p3/3p4/3P3p/P1P4P/1P2QP1B/RB3KR1 w - -|e2h5 g7h6 h2d6
2605|s|e7d6|r4rk1/ppp2ppp/2nb4/5b2/5R2/2NqBN2/PP4PP/R3Q1K1 w - -|a1d1 d3c2 d1d2 d6f4 e3f4
2606|cq7|e4g4|5r2/1p6/pP1p3k/P3pr2/2Pp2Q1/3P2P1/5PK1/8 b - -|f5f2 g2h3 f8h8 g4h4 h6g7 h4h8 g7h8
2606|c|f5c8|R1bk4/1pp3q1/3b1p2/3P3p/3P4/1Q2Bp1P/1P1N1Pr1/5K2 w - -|d2f3 g7d7 a8c8 d8c8 f1g2
2606|fr|b1c3|bn2k2r/p1p1bpp1/7p/3qp2n/8/2NP2PP/PPP1Q1N1/R1B2RK1 b k -|h5g3 e2f2 d5g2 f2g2 a8g2 g1g2 g3f1
2606||e3e1|r5k1/ppp2pb1/2n3Qp/6N1/2BP1qb1/P1P5/1P4PP/4rRK1 w - -|c4f7 g8f8 g5h7 f8e7 f1e1 g7e5 d4e5 f4f7 g6h6
2607|D1|a4a5|8/3k2p1/pp2p2p/P3P3/1PK4P/6P1/8/8 b - -|b6a5 b4a5 h6h5
2607|D|f4e2|r2k3r/1R4p1/pp1Bp2p/3pP3/8/1N6/P3nPP1/6K1 w - -|g1f1 e2c3 b3d4 c3b5 d4c6
2607|D|f6e5|r1r3k1/pR3p1p/2pp3B/4p3/2b1B3/b3P1P1/P4R1P/6K1 w - -|f2f5 g8h8 h6g5
2607|c|g1f3|r4rk1/bp3ppp/p7/3Pp3/bPBnP3/P2RBN2/5PPP/2K4R b - -|d4f3 e3a7 a8a7 d3f3 f8c8
2607||f5f6|8/7p/5kpP/1pR3r1/3p1Nn1/3P1K2/1P6/8 w - -|f4d5 f6f7 f3f4 g5h5 f4g4
2608|fD|b5b7|r2qk2r/pQp1bppp/2n5/3nP3/8/5N2/PPP2PPP/RNB1K2R b KQkq -|d5b4 b7b5 b4c2 e1e2 d8d7
2608|q1|h7h5|8/5p2/4pk2/1p5p/3P4/2P2KP1/1P6/8 w - -|f3f4 f6g6 b2b3 f7f6 c3c4 g6f7 c4b5
2608|q|c5c8|1Qr2k2/p4P2/bp2q1p1/8/8/7P/PP3RP1/6K1 w - -|b8f4 g6g5 f4d4 e6e1 g1h2 e1f2 d4f2
2608||g2f3|5rk1/pp3rq1/2b1p2p/4P1p1/3Q2P1/2P2P2/PPB4P/4RR1K b - -|c6f3 h1g1 f7f4
2610|fq|b5d3|8/8/p7/P7/1p5p/1P1bNp1k/7P/6K1 w - -|e3d1 h3g4 d1f2 g4f4 f2d3 f4e3 d3b4 e3e2 b4d3 e2d3 g1f2 h4h3 f2f3
2612|D1|d3c4|8/8/8/4k2p/1pK3pP/1P4P1/8/8 b - -|e5e4 c4b4 e4f3 b4c4 f3g3 b3b4 g3f4
2612|Ps3|b8b4|8/5p2/3R3p/2Pp2k1/1rpp4/6P1/5PP1/6K1 w - -|d6d5 g5f6 d5d4 f6e5 c5c6 e5d4 c6c7 c4c3 c7c8q
2612|df|d2a5|4q1k1/5ppp/B7/Q1b5/N2nn3/P6P/5PP1/R5K1 b - -|d4b3 a5b5 c5f2
2612|qD1|e6e5|8/6pp/2pk1p2/p3p3/P1K1PP2/2P5/6PP/8 w - -|f4f5 g7g6 f5g6 h7g6 g2g4
2612||a5b4|2r1r1k1/1p2ppbp/p2pbnp1/8/1qPBPP2/2N5/P3B1PP/3RQRK1 w - -|d1b1 f6e4 d4g7 b4c5 g1h1 g8g7 c3e4
2613|q3|e7d7|3R4/1p1r2p1/4kpp1/1P5p/P4P2/4P3/5K2/8 w - -|d8d7 e6d7 e3e4 g6g5 f4g5
2613|s|d8f8|5rk1/1b1r1p1p/p1qNpQp1/1p6/7P/PP6/1P3RP1/3R2K1 w - -|h4h5 h7h6 h5g6 d7d6 d1d6 c6d6 g6g7 d6d1 f2f1
2613|s|e5d4|r6r/3qnpkn/1bppb2N/pp5Q/3pP3/2P3NP/PPB2PP1/R3R1K1 w - -|g3f5 g7f8 h6f7 e6f7 h5h6 f8e8 f5d6 d7d6 h6d6
2613|vdcs|c6c5|r1b2rk1/1pqn1p1p/p3pbpQ/2p1N3/2PPR3/2NB3P/PP3PP1/4R1K1 w - -|e5g6 f7g6 e4e6 f6g7 e6g6 h7g6 h6g6
2614|cr|e5c4|rn2k2r/pp3ppp/2p1p3/5b2/PbNPq3/2N5/1P1K2PP/R1BQ1B1R b kq -|e4d4 d2e1 d4h4 g2g3 h4e4 c1e3 e4h1
2614|f|f1e2|4R3/6pk/7r/3p1q2/8/4Q3/PP2KP2/8 b - -|h6h3 e3d4 f5h5 e2d2 h5e8
2614|k|h3h4|8/p4R2/3p4/2bP1p2/P1P1pk1P/8/7K/8 b - -|e4e3 f7e7 f4f3 h4h5 e3e2 h5h6 c5e3 e7e3 f3e3
2614||c5c6|8/3Q2pk/r1P4p/4p3/1p2P2r/4RPqP/4R1P1/6K1 b - -|a6a1 e2e1 a1e1 e3e1 g3e1 g1h2 h4h5 c6c7 h5g5
2614||c6g2|1k1rr3/1p4pp/p2b1pb1/Q7/1P3PP1/P1p1B2P/B1P3q1/2KRR3 w - -|f4f5 d6c7 a5c5 b7b6 c5c3
2615|D|e6e5|8/7p/p2k2p1/1pppr1P1/3P1P1P/2P1K3/P7/8 w - -|f4e5 d6e6 d4c5 e6e5 e3d3
2615|Pq1|h3h4|8/8/8/p1pk2K1/P6P/8/8/8 b - -|c5c4 g5f4 c4c3 f4e3 d5c4 h4h5 c4b3 h5h6 c3c2 e3d2 b3b2 h6h7 c2c1q
2615|ds|f5e6|r4rk1/pp3p1p/4bpp1/8/2qP4/6N1/PQ3PPP/R4RK1 w - -|g3e4 g8g7 e4f6 g7f6 d4d5 f6g5 d5e6
2615||a5c4|r1b2r1k/ppp2Bpp/1n6/2b1p1NQ/2n5/2Pq4/PP1N1PPP/R1B1K2R w KQ -|d2e4 c5f2 e4f2
2616|6|e1f2|8/2pK4/3p2P1/3P4/Q7/8/4pk2/2q5 w - -|a4h4 f2f3 h4h5
2616|idD|e5d3|4r1k1/p4ppp/2p3q1/8/2P5/3nN2Q/Pr3PPP/R4R1K w - -|e3f5 b2e2 h3d3 e2e5 g2g4
2616|zq1|g7g6|8/8/4Kpk1/4p1pp/4P3/6P1/5PP1/8 w - -|g3g4 h5g4 g2g3 g6g7 e6e7
2617|qDr|e8h8|7r/p5p1/1p1k1p2/3P2p1/P1PKB1P1/1P5P/8/8 w - -|b3b4 h8h3 c4c5 d6d7 e4f5 d7d8 d5d6 h3h1 c5c6 h1d1 f5d3
2618|D6|f3e4|6k1/1p6/p1p3P1/2Pp2Q1/1P1Pq2K/8/8/8 w - -|h4h5 e4e2 g5g4
2618||d3h7|rn1q1rk1/1b3ppB/p3p3/1pb1P3/8/2P2N2/P4PPP/R1BQ1RK1 b - -|g8h7 f3g5 h7g8 d1h5 d8d3
2619|c|e2e7|r3qrk1/p1pnQpbp/1pN2np1/6B1/8/2NP4/PPP2PPP/R3K2R b KQ -|d7b8 e7e8 f8e8 e1d2 b8c6
2619|d|g2f2|1k4r1/ppq5/4Rp1p/8/PP1P4/1Q3N1P/3b1r2/R6K w - -|e6e2 f2e2 b3g8 c7c8 g8c8 b8c8 a1a2 e2e3 f3d2
2619|v|f3f4|6k1/pp3p1p/2p1qp2/4rp2/5R2/P2P2PQ/1PP2P1P/5K2 b - -|e6d5 h3g2 e5e1 f1e1 d5g2
2620|D3|h7h5|8/R7/3K2p1/7p/6PP/4k3/4r3/8 w - -|a7e7 e3f2 e7e2 f2e2 g4g5
2620|r|g8h8|r3r2k/p1pb4/2nb2Q1/4p3/q7/4B3/1PP2P1P/2KR4 w - -|g6h5 h8g7 d1g1 a4g4 g1g4 d7g4 h5g4
2620||f3g5|r3k2r/ppqn1pp1/2pbpn2/6N1/2B3p1/3P2N1/PPPB1PP1/R2Q1RK1 b kq -|d6c5 d3d4 c5d4
2621|c|f5f6|5r1k/1pQ4p/p1p2Rq1/2P5/5Rp1/3rP1P1/PP4KP/8 b - -|d3d2 g2g1 d2d1 f4f1 g6f6
2621||h7g8|r1b2rk1/1pq2pp1/p1nnp3/4P1N1/8/2N5/PP2QPPP/3R2K1 w - -|e2h5 f8d8 e5d6 d8d6 d1d6
2622|3|e2e3|8/pp6/2p5/5k2/3K3p/4Rr1P/PPP5/8 b - -|c6c5 d4d3 f5f4 e3f3 f4f3
2623|k|c3e4|2kr1b1r/ppp1pppp/2n2n2/5q2/4N3/3P4/PPP1BP1N/R1BQ1RK1 b - -|f5g6 g1h1 f6e4 e2h5 g6e6
2623|q|d3g3|1br2rk1/pp3p2/7Q/2p1p1P1/8/2p3qP/PP4B1/4RRK1 w - -|e1e4 c8c6 h6h5 c6g6 e4h4 g3h4 h5h4
2623||b5c4|2b3r1/2P5/3B4/4P2p/p1B5/P1P2k2/7K/8 b - -|g8g2 h2h1 g2d2
2623||c1h6|r5k1/pbb1q1p1/2p1N1nB/2p1P3/3p4/3P3Q/PPP1N1PP/R5K1 b - -|b7c8 h3g3 e7e6 e2f4 e6g4 g3g4 c8g4
2623||f2f3|3rr1k1/5ppp/2p5/Q7/4nB2/5P2/PPP3PP/5K2 b - -|d8d1 f1e2 d1d5
2623||f8d8|3r3k/7p/p3pp1P/4qb2/7Q/Pp3B2/1P4P1/K1R5 w - -|c1c5 h8g8 c5e5
2623||f8e7|r3k1nr/p3bppp/2pqb3/2p3N1/8/2BP4/PPP1QPPP/R4RK1 w kq -|g5e4 d6d7 c3g7
2624|1|c3d4|8/1p6/2k4p/1pp1p1pP/P2PP1P1/3P4/1P1K4/8 b - -|c5d4 a4a5 c6c5 d2d1 c5b4 d1c2 b4a4
2624|fs|c1c7|3r1k2/1pR3pQ/p3pb2/4N3/4Rn1P/8/Pq3PP1/6K1 b - -|f4e2 e4e2 b2a1 g1h2 f6e5 g2g3 e5c7
2624|q|a4b4|5rk1/1p3pp1/2p1P2p/p7/1qP2Q2/3r3P/5RPK/5R2 w - -|e6f7 g8h8 f2e2 d3d7 e2e8
2624||c6d6|4r1kB/3n1p1p/p2Q4/1p3qP1/1P3P2/P7/2P4P/R4RK1 b - -|f5g4 g1h1 e8e2 d6c6 g4h4 c6g2 e2g2
2625|P|g3h4|8/6Pp/p1p5/7P/2P3RK/3k1P2/1p6/6r1 b - -|b2b1q g7g8q b1e1 h4g5 e1e3 g5f6 e3f3
2625|zD1|d2c3|8/p2k4/P1p5/1p3p1p/1P1P1P1P/2K5/8/8 b - -|d7d6 c3d2 d6c7
2626|D|h5f6|3r1rk1/pp1nqpp1/2p1pnp1/8/3PN3/3B1R2/PPP2QPP/5R1K w - -|f2h4 f8e8 e4g5 d7f8 f3h3
2626||d8d1|r5k1/1p3ppp/pqb1p3/4Q3/8/P1B4P/1P3PP1/1R1r2K1 w - -|b1d1 f7f6 e5e6 g8h8 d1d7 c6d7 e6b6
2626||f3g5|2r1r1k1/1b2p2p/3p1ppP/1q1P2N1/1P1Q4/8/1P3PP1/3RR1K1 b - -|e7e5 d4d2 f6g5
2627|kcs|f2f3|1k1r2r1/pqp1n2Q/1p2p3/8/3P4/BR2PP2/P5PP/2R3K1 b - -|b7f3 g2g3 g8g3 h2g3 d8g8 h7g8 e7g8
2627|q|g7h6|r1q4k/pp3Q1p/1bp2p1p/5b2/1P6/P5P1/5PBP/4R1K1 w - -|f7f6 h8g8 g2f1 b6f2 g1f2
2627|r|f2f1|8/8/6b1/6P1/4p2R/2k5/3r2B1/5K2 b - -|e4e3 g2e4 g6e4 h4e4 c3d3 e4e5 d2d1 f1g2 e3e2 g2f2 d1f1
2628|Maf|d2c3|Q7/ppp5/2nk4/8/3P1q2/2K2N2/PPP1P3/RN6 b - -|f4e3 c3c4 b7b5 c4b5 e3e2 b5a4 e2c4 a4a3 c4b4
2629|pd|d4f5|3r1rk1/pp3ppp/2pb4/5N2/4n3/6Pq/PPP1BP1P/RNBQR1K1 b - -|d6c5 c1e3 d8d1
2629||f7e7|3r4/p3k3/4P1np/8/PpPp2BP/1P1N4/6K1/8 w - -|h4h5 g6f8 d3b4 f8e6 b4c6
2630|3|g2g4|8/6p1/8/Pp3pp1/1P2k1P1/4P2P/r7/1R3K2 b - -|f5f4 e3f4 g5f4 g4g5 f4f3
2630|6|g7f6|8/1p2p3/p3Pk1p/K1QP4/2P5/8/1q6/8 w - -|c5c8 b2d2 a5b6 d2b4 b6a7
2630|D1|e3e4|8/3k4/2p3p1/p1P2p1p/Pp2PP2/1K3P2/7P/8 b - -|f5e4 f3e4 h5h4
2630|zq1|d7c8|2k5/1p6/1K6/P2P1p2/6p1/8/6P1/8 w - -|b6c5 c8c7 c5d4 c7d6 g2g3 f5f4 g3f4 g4g3 d4e3 g3g2 e3f2 g2g1q f2g1
2631|D|h4f4|4rrk1/p5q1/2p2p2/3b4/5Q2/4B3/P4RPP/4R2K b - -|e8e4 f4g3 g7g3 h2g3 f8e8
2631|r3|a5a4|8/6k1/1p1R4/6PP/p7/8/1r6/6K1 w - -|h5h6 g7h7 d6d7 h7g6 d7g7
2631||g6g5|8/1k3pq1/p1np4/3N2p1/3PPQ2/3b1N2/P4K2/8 w - -|f4d6 f7f5 d6c5
2632|cD|b3b8|1r3r2/p2k1pQp/2pqp3/8/8/4N3/5PPP/5RK1 w - -|f1d1 d6d1 e3d1 b8b1 g1f1 f8d8 f1e2
2632|ds|f7f5|r4r2/1b4pk/p6p/1p1p1p2/5BRQ/8/Pq4PP/4R1K1 w - -|f4h6 f5g4 h6c1 h7g8 c1b2
2633|1|a2a4|8/8/5k2/4p2P/Pp2P3/2p5/2K5/8 b - a3|b4a3 c2b3 c3c2 b3c2 f6g5
2633|D|f1d1|3r2k1/p3qppp/8/3Brb2/7R/1P3QP1/P4P1P/3R2K1 b - -|g7g5 d5f7 g8g7
2633|h|c4c3|2r2k2/7R/p1b3Rp/1p6/1P6/1Kr2P2/P5PP/8 w - -|b3c3 c6e8 c3b3 e8f7 h7f7
2633|q4|c5d4|8/8/4pK2/p3P3/2bk2B1/P7/8/8 w - -|g4e6 c4b5 e6c8 d4c3 e5e6 a5a4 c8d7
2634|1|b2b3|8/pp6/8/8/2Pk4/1P4K1/P7/8 b - -|d4c3 g3f4 c3b2 b3b4 b2c3 f4e5 c3c4
2634|1|e3f3|8/8/p3k2p/1p5P/1PpP2P1/P2p1K2/8/8 b - -|c4c3 f3e3 d3d2 e3e2 e6d5 g4g5 d5c4 d4d5 c4b3
2634|1|g5f5|8/p7/1p4p1/5k2/1PPK4/8/P7/8 w - -|d4d5 f5f6 d5d6 f6f7 c4c5
2634|1|g5g4|8/8/5p2/4p2p/4K1p1/2kP2PP/5P2/8 w - -|h3g4 h5g4 e4f5 c3d3 f5f6 d3e4 f6e6
2634|qD1|c5b4|8/pp3pp1/8/1P4P1/Pk2PK2/8/8/8 w - -|f4f5 b4a4 e4e5 g7g6 f5f6
2635|D|h5h6|8/8/3p1k1P/8/2p5/1b3BK1/p2p4/R7 b - -|c4c3 a1h1 b3c2
2635|Pq1|a6a5|8/8/8/p7/1k2KP2/8/8/8 w - -|f4f5 b4c5 f5f6 c5d6 e4f5 a5a4 f5g6 a4a3 f6f7 d6e7 g6g7 a3a2 f7f8q
2635|s4|e8h5|8/8/b3p3/p2p1k1B/Pp1P1Pp1/1P2P1P1/6K1/8 b - -|a6c4 b3c4 b4b3 c4d5 b3b2 e3e4 f5f6
2635||b7b5|r1bq1k2/p2p1p1p/n1p5/1p4r1/P3PQ2/1PPB4/2P2P2/4K1NR w K -|h1h7 d8e7 g1f3 g5g8 f3e5
2635||e4h4|r2r2k1/p1p2p1p/2p2qp1/8/7R/6Pb/PP2QP1P/RNB3K1 b - -|f6e5 c1e3 e5b2
2636|D|a3a2|r3r1k1/pp3p2/2p1n3/3p4/5B2/1P3P1R/q1PQPP2/4K3 w - -|h3g3 e6g7 d2d4 a2b1 e1d2 e8e2 d2e2 a8e8 f4e3
2636|v|d2f4|5r2/3n1r2/2p1p1k1/1pPpP1Pp/p1nP1B1P/P2N1K2/1P3R2/6R1 b - -|c4e5 d4e5 d7c5 f3e2 c5d3 e2d3 f7f4 f2f4 f8f4
2636||c6d6|5rk1/R2n1ppp/1p1qp3/8/3P4/3Q1B2/1r3PPP/5RK1 w - -|d3c3 b2b5 c3c6 d6c6 f3c6
2637|qs6|e6d5|6k1/1p3p2/p1p4p/2Pq2p1/1P2p1P1/P7/5PP1/3Q2K1 w - -|d1d5 c6d5 a3a4 g8f8 b4b5 a6b5 c5c6 b7c6 a4a5
2637|v|g7f6|r6r/pp2Rn1p/2p2k2/4Rpq1/8/1P1P1Q1P/2P2P2/5K2 w - -|e7e6 f6g7 e5f5 g5c1 e6e1 c1e1 f1e1
2637||e7c5|r4rk1/1p3pp1/p1p2n1p/2q1bR2/2B5/2N2Q2/PPP3PP/4R2K w - -|e1e5 c5c4 f5f4
2638||c3e4|rn3rk1/1bq2ppp/p2bpn2/1p2N3/4NB2/3B3Q/PPP2PPP/3R1RK1 b - -|f6e4 f1e1 d6e5
2639|qD3|e8f8|5rk1/2R5/6P1/2p2K2/1p3P2/8/8/8 w - -|f5g5 b4b3 f4f5 b3b2 c7b7 c5c4 b7b2
2639|z1|g7h6|8/1p6/p1p1p1pk/2PpP3/1P3PK1/2P1P3/8/8 w - -|g4h4 h6h7 f4f5 g6f5 h4h5 h7g7 h5g5
2640|D|g5e7|8/1p2Q2k/2p3p1/p3B2n/2P1r3/1P6/P4qPP/5R1K b - -|h7h6 f1g1 f2f5
2640|pkq|a5a2|2r2rk1/1p2ppbp/p2p1np1/3P4/2PQ4/1P4P1/qB3PBP/3R1RK1 w - -|d4c3 f6h5 d1d4 b7b5 f1a1 a2b2 c3b2
2641|D1|h6h5|8/8/6k1/5ppp/5P2/5K1P/6P1/8 w - -|h3h4 g5h4 f3e3 g6f7 e3d4 f7e6 d4c5
2641|f|b6c5|r4k1r/p2np1b1/2p1Qnpp/2q5/5B2/2N2N2/PPP2PPP/3R2K1 w - -|f3h4 c5h5 d1d7 f6d7 h4g6 h5g6 e6g6
2641||g7h6|5r2/p1R4p/6pk/8/8/1Q6/PP1q3P/7K w - -|b3h3 h6g5 h3g3 g5f5 c7c5
2642|s|b6a6|r4rk1/pp3p2/q2bbB2/3p3p/2p3pP/2P1P3/PPQ2PP1/2KR3R w - -|d1d5 e6d5 c2f5 d6f4 f5f4 d5e4 f4h6 a6f6 h6f6
2643|4|d2d3|8/5p1p/1p2b1p1/1pk1P1P1/3p1P1P/1B1K4/PP6/8 b - -|e6c4 b3c4 b5c4
2643|f|d7h3|2kr3r/1pp2pp1/1p1p1nq1/8/1P2P2p/P1NQ1P1b/4N1P1/R4RK1 w - -|e2f4 g6g3 c3e2 g3g5 f4h3
2643|vr3|d5e5|8/6r1/1P6/4R2p/8/3K2P1/4p2P/4k3 b - -|e1d1 e5e2 g7d7 d3c4 d1e2
2643|z1|e2f3|8/8/8/5pp1/8/5KPk/5P2/8 b - -|h3h2 f3e2 h2g1
2643||e7c6|3r3r/Rp1k1pp1/2n1p3/Q2p3p/4q3/1P3NP1/5PP1/6K1 w - -|a7b7 d7e8 a5c7 e4b1 g1h2 b1g6 f3e5 g6f6 e5c6
2643||f3h4|8/1p4kp/p2q1np1/5pQ1/3Pr2N/P6P/1P3PP1/2R3K1 b - -|e4f4 g5g3 f6e4 h4f5 f4f5
2644|3|f6e5|8/6p1/3R3p/4kP2/6PK/4r3/8/8 w - -|d6g6 e5f4 g6g7 e3e1 h4h5
2644|4|d6e5|8/8/p4bkp/Pp1pB3/1P1P2P1/6K1/8/8 b - -|f6e7 e5f4 e7b4
2644|s|c6d4|r4rk1/1bqn1pp1/p2pp3/1p4Q1/3nP3/P5N1/BP3PPP/R3R1K1 w - -|g3h5 g7g6 g5h6 g6h5 h6g5 g8h7 g5h5 h7g7 h5g5
2644||e1d1|r1b2k2/1ppp1pp1/pbn4p/8/PPBpq3/1QP3P1/5R1P/RNBK4 b - -|d7d5 f2f7 f8f7 c4d5 c8e6
2645|qs|d4c2|6k1/R4pp1/7p/p1r5/1p4P1/2p4P/P1N2P2/6K1 b - -|c5d5 c2e3 d5d1 g1g2 d1a1 e3c2 a1a2 c2b4 a5b4 a7a2 b4b3
2645|r|c8b7|6rr/1k2b3/1PnpQ3/4p3/8/2PP2Pp/4KP1q/R7 w - -|e6d7 b7b6 a1b1 b6c5 d7b7 d6d5 b1b6 c6d4 c3d4
2646|D|a6a7|8/P1n2p2/8/6p1/4P2p/4KP2/6k1/3B4 b - -|g2g3 e4e5 h4h3 f3f4 g5g4
2646|c|d8d1|2k1b3/1p3p1r/pq2NQpp/4P3/4pPP1/2P5/PP4P1/1K1r3R w - -|h1d1 f7e6 f6f8 b6b5 c3c4 b5c6 d1d6
2647|D3|b3c4|2K5/3R4/k6r/p2p4/2Pr4/8/P1R5/8 b - -|d4c4 c2c4 d5c4 d7d5 a6b6
2647|D|h4e4|5rk1/pb5p/2q3p1/3N4/2p1Q3/2P5/PP4KP/3R4 b - -|f8e8 d5f6 g8f7 e4c6 b7c6
2647|pq|h7g6|8/p7/2p1N1kp/1b4p1/8/1P4PP/P4K2/8 w - -|e6c5 g6f5 a2a4 f5e5 a4b5
2648|q3|b4d4|8/8/4k3/2R5/3R1P2/1PpP3P/r1r3PK/8 b - -|c2g2 h2h1 g2e2 d4e4 e2e4 d3e4 c3c2
2648||d4d3|2r5/p5kp/5p2/Pq2pQ1P/5p2/3p4/2r2PP1/4RRK1 w - -|h5h6 g7f7 e1b1
2649|qD|d2d5|8/2pQ1pk1/pp2r3/2pR2p1/2P5/4PqP1/PP3P2/6K1 b - -|e6f6 d5g5 g7h6 d7d2 h6g5
2650|h|c6e6|4k2r/p3b1pp/1p2r1b1/2q5/8/1Q2R3/PP3PPP/5RK1 w k -|b3e6 g6f5 b2b4 f5e6 b4c5 e7c5 e3e6
2650||c2c3|1r5r/2q5/p3Pk1p/2p2Pp1/6P1/2KP4/4Q3/R6R b - -|c5c4 d3c4 c7g3 c3c2 g3b3
2651|D|g7h6|r2r2k1/3q1p2/p1pbp2p/1p5Q/2PPR3/1P4P1/P4P1P/R5K1 w - -|h5h6 f7f5 e4h4
2652|D|e2d3|8/8/3p4/2b5/p1P5/3K2R1/1k6/8 b - -|a4a3 g3g8 b2b3 g8b8 c5b4
2652|Mrs|c4c2|N2k2nr/pp3RQp/3p2n1/2b1p3/6b1/3P4/PPq4P/R1B2K2 w - -|f7f8 g6f8 c1g5 g8f6 g5f6 d8e8 a8c7
2652|m4|g6f5|8/2k5/1pp5/2P1KpP1/1P2P3/8/2b5/8 w - -|c5b6 c7b6 e4f5
2652||a8a6|6k1/6p1/r2p3p/2p5/2P1Pp1q/3P4/1Q3PP1/1R4K1 w - -|b2b7 h4g4 f2f3 g4e6 b7a6
2653|D|d2e4|4r1k1/p1q2pp1/5np1/2p3N1/4Nb2/2P2Q1P/PP3PP1/R5K1 b - -|c7e5 a1e1 g8f8
2653|D|h5h6|8/8/1R5P/5p2/1p1pk3/2b5/P5P1/7K b - -|d4d3 b6e6 e4d5 e6e8 d3d2 e8d8 d5e4 h6h7 e4e3
2653|c|g2h2|2r5/5p1k/p5pp/Q1Pq4/P7/2R3PP/5P1K/8 b - -|d5d2 h2g2 c8c6 a5b4 c6f6 c3f3 d2b4
2653|edcfrs|d2c3|7r/8/2n1p1k1/1p1p1nB1/1PpPpPQP/2q5/6BK/6R1 w - -|g2e4 d5e4 g5d8 g6f7 g4g6 f7f8 g6f6 f8e8 f6h8 e8d7 h8h7 c6e7 d8e7 c3d2 h2h1 f5e7 h7e4
2653|f|e2d3|8/2p5/3p4/pPpPp3/P1P1Pp1n/3K1PkP/8/5BN1 b - -|g3f2 g1e2 h4f3 b5b6 c7b6 e2f4 e5f4
2653|vfhrs|d6h2|r2qk2r/ppp3pp/2p2n2/5b2/2BPp3/8/PPP2PPb/RNBQR1K1 w kq -|g1h2 f6g4 d1g4 f5g4 e1e4 e8d7 e4g4
2653||f8e8|4k3/p6p/2pq2p1/3r4/N7/1Q6/PP4Pb/5R1K w - -|a4c3 d5e5 b3g8
2654|1|h6h5|8/4k3/2K1pp2/6pp/4P3/5P1P/6P1/8 w - -|h3h4 e6e5 h4g5
2654|e|g8f6|rn2k2r/1p3ppp/p3pn2/P2p4/8/3Q4/1q1B1PPP/2R1K1NR w Kkq -|c1c8 e8d7 c8h8 b8c6 h8a8 b2a1 d2c1 a1c1 d3d1
2654|s|e1f2|2k3r1/pb3p2/1pn1p3/1N2Pn1P/5P2/P1p3r1/2P2KP1/R1B2B1R b - -|c6d4 b5d4 g3g2 f1g2 g8g2 f2e1 f5d4
2655|Mas|f1d1|4r1k1/p2bp2p/3pNp2/1p1P1PpQ/6N1/1P4PK/P5BP/2rq4 w - -|h5f7 g8f7 g4h6
2655|afs3|e6e5|8/3R1p2/2rp1k1p/3pp1p1/3P1PP1/4P1KP/8/8 w - -|d7d6 c6d6 f4e5 f6e7 e5d6 e7d6 g3f3 d6d7 e3e4
2655|f|b8c6|r1b1kbnr/ppp1p1pp/2n5/1Q3p2/3qp3/2N5/PPP2PPP/R1B1KBNR w KQkq -|c3d5 e7e6 d5c7 e8f7 c2c3 d4d6 c7a8
2655|q|f7e6|2r5/7k/1qp1pPp1/3p3p/5Q1P/1r1BRK2/6P1/8 w - -|d3g6 h7g8 g6d3 b6c7 f4g5
2656|1|f2f4|8/6kp/2p1p1p1/2P5/5P1P/6P1/8/6K1 b - -|e6e5 f4e5 g7f7 g1f2 f7e6 f2e3 e6e5
2656|D|f1f3|1k5r/2p5/R1Qp1p2/3P4/8/2K2qp1/PP6/8 w - -|c3b4 f3f4 b4b5 f4f1 b5a5 f1a6 a5a6
2657|D1|e6d5|8/2p2p2/2p2Pp1/3kP1Pp/K2P3P/8/8/8 w - -|a4a5 c6c5 d4c5 d5e5 a5a6
2657|q1|d5e4|8/p3K3/2p1p3/1pP2p2/1P2kPp1/P5P1/8/8 w - -|e7e6 e4f3 e6f5 f3g3 f5e5 g3f2 f4f5 g4g3 f5f6
2658|5|d8c8|2K5/8/1p1k4/1P1p4/P7/1nN5/8/8 b - -|b3c5 c3d1 c5a4
2658||a7c7|8/2R5/4pk1p/1P5P/1rBp2P1/4bPK1/8/8 b - -|d4d3 g4g5 h6g5
2658||d3c4|3rkbnr/1b4pp/p3p3/2pqNp2/2P1NP2/4B3/PP4PP/R2Q1RK1 b k -|d5d1 f1d1 d8d1 a1d1 b7e4
2658||f8e8|r2qr1k1/1b1n3p/2n1pp1B/p2p4/1b1P4/1P6/P2NBPPP/2RQR1K1 w - -|e2a6 g8h8 a6b7
2659|4|d5d4|8/8/8/P4b1P/1K1k2p1/6B1/4p3/8 w - -|a5a6 f5e4 h5h6 e2e1q g3e1 d4e5 e1c3
2659|D|h3h4|8/1b4p1/1k5p/1N6/2K2P1P/8/6P1/8 b - -|b7a6 c4d5 a6b5 d5e6 b5c4 e6e7 h6h5
2659|cfq|f2e3|r1b2rk1/pp2q1pp/2pb1n2/3p1p2/2P5/1P2PN1P/PBQNB1P1/2R2RK1 b - -|e7e3 f1f2 d6c5 c1f1 e3e2
2659|qD5|g6f4|8/1p6/4n3/2k4p/p3PN1P/4K3/P7/8 b - -|e6f4 e3f4 b7b5 f4e3 c5c4
2659|vds|d1e2|rnb1k2r/ppp2N1p/8/2bn4/2B2p1q/8/PPPPQ1PP/RNB2K1R b kq -|d5e3 d2e3 f4f3 e2f3 h4c4
2659||c5c6|k3r1r1/2Q1P3/p1R3q1/1p4B1/8/2P4p/PP5P/4R1K1 b - -|g6g5 g1f2 g8f8 f2e2 e8e7 c7e7 g5e7
2659||g4h4|2r3k1/pp2p1r1/3p1nBQ/n2P2Np/2P4q/PP6/6P1/5RK1 w - -|f1f6 h4d4 f6f2 d4f2 g1f2
2660|icPq1|b4c5|8/7p/8/2K1kp2/8/1P3P2/1P6/8 b - -|h7h5 b3b4 h5h4 b4b5 e5e6 c5c6 h4h3 b5b6 h3h2 b6b7 h2h1q b7b8q h1c1 c6b6 c1b2
2660|kqD|a7b7|5k1r/1Q1p1p2/2rq2p1/8/8/P5Pp/1P3P1P/2R2RK1 b - -|d6d5 b7b4 f8g7 f2f3 h8b8
2660|vPr1|h5h4|8/pp6/3k1P2/3P2p1/4K2p/1P6/P7/8 w - -|e4f5 h4h3 f6f7 d6e7 f5g6 h3h2 d5d6 e7d7 f7f8q h2h1q f8e7
2660||g6f7|2k5/3r1P2/1p6/p6P/P1Ppp3/1P1R2Q1/4q3/1K6 b - -|e2f1 b1a2 e4d3 g3g8 d7d8
2661|Ms|g8f8|2r2k2/1p1b1pp1/3qpn2/p2pN1p1/P2P4/2r2QP1/5PKR/7R w - -|e5g6 f7g6 f3f6 g7f6 h2h8 f8e7 h1h7
2661||h3g2|4r1k1/pbp2p2/1p3b1p/2q5/4N3/2PB4/PPQ3pP/5R1K w - -|c2g2 g8h8 e4c5 b7g2 h1g2
2662|c|h5c5|3r4/R2nkpp1/4p3/p1r5/1b1N4/5NP1/6KP/3R4 w - -|f3e5 e7e8 d4c6 c5d5 d1d5 e6d5 e5d7
2662|d|d1d6|6r1/6q1/p2R2k1/1p6/7Q/P3p1KP/2P3P1/8 b - -|g6f5 h4g4 f5e5
2662|fDr|b7b5|2k2r2/7p/3PP3/1p5N/1P4K1/4b3/8/8 w - -|e6e7 f8g8 g4f5 c8d7 h5f6 d7d6 f6g8 d6d7 g8f6 d7e7 f6d5 e7d7 d5e3
2662|q3|d1h1|7r/8/p5p1/3p1k2/PP3P2/8/1P3PKp/7R b - -|d5d4 b4b5 a6b5 a4b5 d4d3
2662|qD3|g1f1|7r/8/7P/1p6/1Pk5/P2p3R/6P1/5K2 b - -|h8e8 h3h4 c4c3 h4h1 d3d2
2662|zqD6|f8f7|8/1p1Q1qkp/p2p2p1/P2P2K1/1P4P1/7P/8/8 w - -|d7f7 g7f7 g5h6 f7g8 h3h4 g8h8 h4h5 g6h5 h6h5 h8g7 g4g5 g7g8 h5h6 g8h8 g5g6 h7g6 h6g6 h8g8 g6f6
2663|Ms|g6h5|2rq1rk1/3b1p1p/p2p4/1p1N1Pbp/3BP3/1P6/1PP4P/1K1R2R1 w - -|g1g5 d8g5 d5e7 g5e7 d1g1 e7g5 g1g5
2663|as|e2a6|3r1rk1/4q2p/Q1bp2p1/2P1p3/1p6/1P6/PB4PP/3RR2K b - -|c6g2 h1g2 e7g5 g2h1 f8f2 a6c6 g5f4
2663|s|b2f2|3q1rk1/1b1n1p1p/p2p2pQ/3Np1Pn/2B1P3/P1N5/5r2/2KR3R w - -|h1h5 g6h5 g5g6 d8g5 h6g5
2664|q|f6g5|8/pp1R2p1/2p1p1p1/5rk1/3Q4/1q6/1P3P1P/6K1 w - -|h2h4 g5h5 d7d8 g6g5 d8h8 h5g6 h4h5
2664|s|b3c3|6k1/1p5p/3K4/P1BP4/2P5/2r5/8/8 w - -|d6e6 c3c4 d5d6 c4c5 d6d7
2664||d7f5|2kr1b1r/p1p2ppp/2p5/2q2b2/3NR3/3Q1P2/PPP3PP/R1B3K1 w - -|d3a6 c8b8 b2b4 c5b6 a6b6
2664||f6g4|1r1r2k1/5ppp/3P4/5q2/p3p1n1/P7/B2RQ1PP/3R3K w - -|d1f1 f5g5 a2f7 g8h8 d2d5 g5h4 d5h5
2664||g7e5|1k1r2r1/1p6/4p2p/1q1pbn2/p2N2Q1/8/PP1B2PP/2R2R1K w - -|g4f4 b5f1 f4f1
2665|cD|d3c3|4rqk1/1b2r2p/pp2Pp2/5N1P/P4p2/2Q5/1P2RP2/4R1K1 b - -|e7g7 g1h2 g7g2 h2h3 g2g5 e1g1 g5g1 e6e7 e8e7 e2e7 b7c8 h3h2 c8f5 c3c4 g8h8
2665|s|e6c8|2qr1r1k/5pp1/1P1b1n1p/p2p4/B1p2R2/2P3BP/1P3QP1/4R2K w - -|f4f6 d6g3 f2g3 g7f6 g3f4
2666|3|g6g3|8/1k6/7K/8/8/p5R1/4r1PP/8 b - -|e2e6 h6g5 a3a2 g3a3 e6a6 a3a2 a6a2
2667|mc|b6b2|rn2k2r/pp2ppbp/2p3p1/5b2/2P1NB2/8/Pq2QPPP/3RKB1R w Kkq -|e4d6 e8f8 e2b2 g7b2 f4h6 f8g8 d6f5
2668|q|f7b7|8/pQ4pk/4p2p/1Pbpq3/8/5P2/6PP/3R3K b - -|c5d6 g2g3 e5e2 d1g1 d6c5 h2h3 c5g1
2668|zD1|e3d3|8/8/5p2/4kP1p/7P/3K1P2/8/8 b - -|e5f5 d3e3 f5e5 f3f4 e5d5 e3d3 f6f5
2669|acs|h8d8|2rr4/1b2kpp1/p3p2p/1p1nq3/3NN3/P2Q4/1PP3PP/1K1RR3 w - -|e4d6 e5d6 d4f5 e7f8 f5d6
2669|q1|c6c5|8/8/1p1k2p1/2p3p1/P1KP1pP1/5P1P/8/8 w - -|d4c5 b6c5 c4b5 d6d5 a4a5 d5d6 a5a6 d6c7 b5c5
2669|qs|c4f1|2k3r1/ppp3rp/2n2q2/8/3p4/5pP1/PPPB1R1P/RN3QK1 b - -|g7g3 h2g3 g8g3 g1h1 c6e5 b1c3 e5g4
2669||e6c5|8/3R1pk1/p6p/2n3p1/5b1P/1BP2P2/PP2qP2/1K1R4 w - -|d7f7 g7g6 h4h5 g6h5 f7f6
2670|hD|a3c2|3r2k1/pp5p/1q4p1/3Rp1Pn/2B5/2P4Q/K1N2r2/7R b - -|f2c2 a2a3 d8d5 c4d5 g8f8 h3c8 f8e7
2670|q1|a6a5|8/8/6k1/ppp1p1P1/6K1/P1P5/2P5/8 w - -|c3c4 b5c4 a3a4 c4c3 g4h4 e5e4 h4g4 e4e3 g4f3
2671|D1|f3g4|8/7p/3p4/p2Pk3/6K1/2P5/P6P/8 b - -|e5d5 g4f5 a5a4
2671|q1|g3g2|8/7p/8/5pKp/5P1P/8/6k1/8 w - -|g5f5 g2g3 f5e5 g3h4 f4f5 h4g5 f5f6
2671|q3|d3a3|6k1/p3p2p/6p1/2P2p2/1P2p3/r6P/5PPK/1R6 w - -|b1c1 a3d3 c5c6 d3d8 c1a1
2671||b5a6|3q3r/5pk1/Q2p2p1/p1rPp3/P1N1Pb2/6P1/1P3P1P/3R1RK1 b - -|d8d7 f2f3 d7h3 f1f2 f4g3
2672|Mafs|a1h1|2r2rk1/1b4pp/p2p4/1p3N1P/4P3/P1PQ4/2PK2R1/7q w - -|g2g7 g8h8 g7g8 h8g8 d3g3 g8f7 g3g7 f7e6 g7e7
2672|rs|h8f8|3k1r2/p3bR2/3qP1Qp/2pp2p1/8/2P5/P2r2PP/1R4K1 w - -|f7e7 d6e7 b1b8 d8c7 b8f8 e7f8 g6f7 f8f7 e6f7
2672|v|f7f5|r4rk1/1b1n2p1/p1q1p2p/1pb2p2/4N2B/1B6/PPPQ1PPP/R3R1K1 w - -|b3e6 c6e6 e4c5 e6c6 c5b7
2673|D|g2h4|8/6p1/8/2p4P/7N/3K1Pk1/8/8 b - -|g3h4 h5h6 g7h6 f3f4 h4h5 d3e4 h5g6
2673|v|b8b2|3qr1k1/5pbp/p5p1/3Np3/Q7/7P/1rP2PP1/3R1RK1 w - -|d5c7 d8c7 a4e8
2674|q|e8d8|3r2k1/pp3p1p/3P2p1/8/8/1Q6/PPr2q1P/K2R3R w - -|h1f1 d8d6 d1b1 f2f1 b1f1
2674|zq1|f2f3|8/7p/5p2/p2p4/1p1k4/1P3P1P/P2K2P1/8 b - -|f6f5 g2g3 h7h6 d2e2 d4c3
2674||e6g4|5rk1/1pp3bp/n2p4/4p1NP/1PP2pq1/3B4/5PP1/1Q2K2R w K -|d3h7 g8h8 b1g6
2675|P3|c1g1|8/4P3/5Rpk/3p3p/3P4/5P2/2p1K1P1/6r1 w - -|f6c6 c2c1q c6c1 g1c1 e7e8q
2675||c3b4|2r4q/1k3p2/r2Bp1p1/p2pP3/PP1RbPP1/1P4Q1/1K6/2R5 b - -|c8c1 b2c1 a6d6
2675||h8f8|5Q2/8/4p3/3b1k2/1P2pP1p/2P2np1/6K1/8 b - -|f5g4 f8g7 g4f4 g2h3 f4e3 c3c4 d5c4
2676|Mafrs|f1b1|1r4k1/3b3R/4p1n1/2p1P1N1/p1P3P1/1qN5/1P1K3Q/1r6 w - -|h7g7 g8f8 g7g8 f8g8 h2h7 g8f8 h7f7
2676|Pq1|c5b6|8/8/pK6/1p5p/6k1/1P4P1/P6P/8 b - -|b5b4 b6a5 g4h3 a5b4 h3h2 b4a5 h2g3 a5a6 h5h4 b3b4 h4h3 b4b5 h3h2 b5b6 h2h1q
2676|c|c3e2|2b2r1k/b2q2p1/p6p/1pp1p3/3nB2P/3P2P1/PPPQN1KN/R3R3 b - -|d7h3 g2g1 c5c4 e2d4 a7d4 e1e3 h3g3
2676|m|d5f3|r6k/ppp3pp/2N5/2b5/7q/5B2/PPPP1rPP/RNB1QR1K b - -|c5d6 h2h3 f2f3 c6e5 d6e5
2676|rs|f5e4|k3r3/p1p5/2pq1p2/8/P2PQ2p/7K/6R1/1R6 b - -|d6a3 h3h2 a3g3 g2g3 h4g3 h2g3 e8e4
2676||f5e4|3rk2r/1p2np2/p7/8/4Q1pq/2P1P1N1/PP3PP1/R3R1K1 b k -|d8d2 e4e7 h4e7
2676||f7f5|r4rk1/1ppbb1p1/3p3p/nP2pp2/4P3/2PBBqPP/2NQ1P1R/1R2K3 w - -|d3e2 f3e4 b1b4 a5b3 d2d1
2676||g7g6|r4rk1/p4p1p/2p1pnp1/1p1P4/5P2/1P1Bq3/1BQn4/K4RR1 w - -|d3g6 f7g6 g1g6 g8h8 g6f6
2677|afrs|e2f1|4rr1k/6p1/7p/3R4/1P2q3/2P3PP/1B1Q4/5BKR b - -|f8f1 g1f1 e4f3 d2f2 f3h1
2677|cqDs|c4e6|1r6/8/R3B1pk/1Pb1p3/4P1pP/1Pp2rP1/2R2P2/6K1 b - -|f3f2 c2f2 c3c2 a6a1 b8d8 g1g2 c5f2 e6d5 f2e3
2677|zqD1|c4d5|8/2p5/1k6/p2K1p1p/P4P1P/5P2/8/8 b - -|c7c5 d5e5 c5c4 e5d4 c4c3 d4d3 b6c6 d3c3 c6c5
2677||h7g8|6k1/b5p1/2P4p/8/4Q1K1/6P1/5q1P/8 w - -|e4e8 f2f8 e8f8 g8f8 c6c7
2678|id|f1e1|r1b1r1k1/ppp1bpp1/5n1p/4N3/2Pq4/2NP1Q1P/PP3PP1/R1B1R1K1 b - -|e7d6 c3e4 e8e5 e4f6 g7f6
2678||a3a4|8/8/8/1K2kp1p/P6P/8/8/8 b - -|f5f4 b5c4 f4f3 c4d3 e5f4 a4a5 f4g3 a5a6 f3f2 d3e2 g3g2 a6a7 f2f1q
2678||e2e4|3q2k1/6b1/3P2r1/pN5r/P3Q3/5p2/5B1P/3R1R1K b - -|d8g5 e4d5 g5d5 d1d5 h5d5
2678||e5d6|8/1K6/pBPk4/P7/1PP1q3/8/8/8 w - -|c4c5 d6e7 b4b5 a6b5 a5a6
2679|c|f4e3|2k3r1/pp3p1p/2nbqp2/3r4/8/4QN2/PP2BPPP/2R2RK1 b - -|e6h3 g2g3 d6g3 f2g3 g8g3 g1f2 g3g2 f2e1 d5e5
2680|D|g3f2|2k3nr/Qpp1qp2/p1b1p3/P3P3/1P5r/B1N5/5KB1/1R3R2 b - -|c6g2 a7a8 c8d7 b1d1 g2d5
2680|D|h2f3|8/8/8/4Kp2/5p1k/R4N1p/2r5/8 b - -|h4g4 e5f6 c2e2
2680|aq|e2c1|8/7p/6p1/1ppb2P1/p4P2/P1P1K2k/1P6/2N5 b - -|d5c4 c1d3 c4d3 e3d3 c5c4
2681|ac|f8f7|1r2q3/5rkp/p1pQ2p1/4p3/1p2b1PB/bB6/P6P/K2R4 w - -|b3f7 g7f7 d6c7 f7g8 h4f6 e8f8 d1d7 f8f6 c7b8 f6f8 d7d8 f8d8 b8d8
2681|hr|c8c2|6k1/1b4q1/3R1np1/p3p1Q1/np2P1P1/5P2/PPr5/2K4R w - -|c1c2 g7c7 c2b1 c7d6 g5g6 g8f8 g4g5 d6d3 b1a1
2682|Pr|f4f5|k7/5ppp/PP2p3/KN3r2/8/8/8/8 w - -|a5b4 g7g5 b5c7 a8b8 a6a7 b8b7 a7a8q
2682|v|h8g7|5r2/p4pkp/3p3b/7R/5p2/qB5P/P1P3P1/5Q1K w - -|f1f3 a3b2 f3g4 g7h8 h5h6
2683||h4f3|8/p5k1/2ppr2p/3n2pP/3P4/1P2nNQ1/P5P1/7K b - -|e3f5 g3h3 g7f6 g2g4 d5f4
2684|c|h1d1|r6r/q3k1p1/7p/1B1pP3/1n1p4/1N3Q2/1PP2PPP/1K1R4 b - -|h8c8 b5d3 a7a2 b1c1 a2b3
2684||g8h7|r4r2/2p4k/2n2BR1/p2b3p/1p5P/1P6/PKPP4/5R2 w - -|g6g7 h7h6 g7g5 f8f7 g5d5
2685|cs|g4f3|r3kb1r/pbpn1p2/1pn1p3/3pP1B1/1q1P4/2NB1QP1/PPPN3P/R4RK1 b kq -|b4d4 g5e3 d4e3 f3e3 f8c5
2685|q|e6e5|2kr4/p1p1Q2p/2B5/1P2pq2/8/6P1/5PKP/8 w - -|b5b6 a7b6 e7a3 f5e4 c6e4
2686|6|g3h4|8/p7/6Qp/1P2p3/6PK/3Pkq2/8/8 b - -|f3f4 h4h3 e3f2 g6f5 f2g1 f5f4 e5f4
2687|qD1|b7b5|8/8/p1pp4/1p2p1k1/3PP2p/1PP2K2/1P4P1/8 w - -|b3b4 g5h5 d4d5 c6d5 e4d5 h5g5 b2b3
2687|zq1|h4g5|8/1p6/p6p/4kpP1/2P5/PP2K1P1/8/8 b - -|h6g5 b3b4 b7b6 a3a4 a6a5
2687|zq1|h6h5|8/8/8/6pk/2pPK3/2P5/8/8 w - -|e4f5 g5g4 f5f4 h5h4 d4d5 h4h3 d5d6 g4g3 d6d7
2687||e3d2|5rk1/1B1n2pp/4p1q1/1p6/2rP1p2/7P/PP1Q1PP1/R4RK1 b - -|f4f3 g2g3 c4c7 b7f3 f8f3
2687||f7e6|r4rk1/ppp1b1pp/2q1p3/7b/3B4/1B5P/P1PR2P1/4QRK1 w - -|e1e5 f8f1 g1f1 a8f8 f1g1 e7f6 e5h5
2688|zh|e6d5|8/8/6p1/3k1p2/5b1P/5K2/5P2/8 w - -|f3f4 d5e6 f4g5 e6f7 g5h6 f5f4 h6g5
2689|4|e5f6|8/8/1Pk2K2/2Pp1B2/p3p2p/4P3/7P/8 b - -|a4a3 b6b7 c6c7 f6e5 a3a2
2689||c2c3|5r2/ppp5/3q3p/6k1/1n1p2b1/BPPB2P1/P2P4/RN2Q1K1 b - -|f8f3 g1h2 b4d3 a3d6 d3e1
2691|1|e3d3|8/8/2p1pp2/pp1k3p/3P2pP/PPPK2P1/5P2/8 b - -|a5a4 b3a4 b5a4 c3c4 d5d6 c4c5 d6d5
2691|D1|f7f6|8/8/1p1k1pp1/p1pPp3/P1P1K2P/1P6/5P2/8 w - -|e4f3 f6f5 f3g3 d6e7 h4h5 g6h5 g3h4 e7f6 h4h5 e5e4 h5h4
2691||g4h3|r4rk1/pp2ppbp/6p1/2qN4/8/P4P1b/BP2QP1P/R2R2K1 w - -|b2b4 c5d5 a2d5
2692|c|a4b3|r1bR1bk1/1p1n1p1p/2p1p1pB/1q2P3/2N3P1/1pP4P/PP6/2KR4 w - -|d1d7 c8d7 d8a8 b5c5 a2b3
2692|dD|a8f8|5rk1/4b1pp/bnpqp3/p7/2P5/2N5/PP1NQ1PP/R1B4K w - -|c4c5 d6c5 e2a6 b6c4 d2f3
2692|h|f4g4|8/kb6/1p6/p3K1p1/6rp/7P/1P2RP2/8 w - -|h3g4 b7f3 e2e3 f3g4 e5f6
2693|Mas|h4g3|r1r5/2P1bpk1/p3p1p1/Bp2P3/3R1PP1/P2Q2KP/4q3/3R4 b - -|e7h4 g3h4 c8h8 h4g3 h8h3 g3h3 a8h8 h3g3 e2h2 g3f3 h8h3 f3e4 h2g2 d3f3 g2f3
2693|fr7|d6d3|4r3/7p/p3rk2/1p3p2/P7/2PQ1K1P/1P5P/8 b - -|e6e3 d3e3 e8e3 f3e3 b5a4 e3f4 f6e6 h3h4 e6d5 h4h5 d5c4
2693|qD1|a7b6|8/1kp5/1p6/2K5/6P1/6P1/8/8 w - -|c5d5 c7c6 d5e5 b7c7 g4g5 c7d7 e5f6
2693||e5d4|r5k1/5pb1/b5p1/3r4/2pqN2Q/7P/P1B3P1/4RR1K w - -|e1d1 d5h5 h4e7
2693||g2g3|r1k4r/1p3ppp/8/p4b2/1nP2q2/Q4NP1/PP1RBP1P/2K4R b - -|f4e4 e2d3 e4f3 d3f5 f3f5
2694|c|a8c8|2r1r1k1/5ppp/p2p1n2/1p1b1P2/2p1q1P1/4B2P/PPPQ4/2K1RBR1 w - -|g4g5 c4c3 b2c3 e4a4 g5f6
2694|d|a4c4|r2r2k1/pp3pp1/1b2q2p/4p3/2Qn4/4N1PP/PP2PPB1/R1BR2K1 b - -|d4f3 g2f3 d8d1 g1h2 b6e3
2694|s|g7g5|r1bq1rk1/1pbpnp2/2nNp2p/p3P1p1/2B4B/1Q3N2/PP3PPP/R2R2K1 w - -|f3g5 h6g5 h4g5 c6e5 g5f6 e5g6 b3h3
2694|vas|g4h5|1r3bk1/5ppp/2p2P2/2PpR1Pb/3P4/1P2R3/8/6K1 w - -|e5e8 b8b4 e8f8 g8f8 e3e8 f8e8 f6g7
2695|mcfs|f5f4|2k3r1/p1p2q1p/P2bp1r1/BP1p4/3P1p2/4P1P1/4Q2P/R1R3K1 w - -|a5c7 d6c7 b5b6 f4g3 c1c7 f7c7 b6c7 g3h2 g1h1 g6g1 h1h2 g1a1 e2b2 a1a6 b2b8
2695|ms|f5f6|6rk/ppR2prp/5P2/4Q3/4P3/1P1pq1P1/P4R1P/6K1 b - -|g7g3 h2g3 d3d2 c7d7 g8g3 e5g3 e3g3 f2g2 g3e1
2695||d7f5|6k1/5p1p/5p2/3p1b2/3N4/4P2P/3q1PP1/1R4K1 w - -|b1b8 f5c8 b8c8 g8g7 d4f5 g7g6 f5e7
2696|hD3|h7f7|1R6/4Kr2/8/k7/1p6/8/8/8 w - -|e7f7 a5a4 f7e6 a4b3 b8c8
2696|pf|c2c3|2rb1rk1/5p2/1pb3pQ/3pq3/8/P1PB2NP/1P3PP1/2R2RK1 b - -|d8g5 c1e1 e5f4 g3h5 g5h6 h5f4 h6f4
2696|vdf|b8c6|r1br4/1p2kpQ1/p1n1p3/2q1N3/P7/2p3P1/1PP2PP1/R3K2R w KQ -|g7g5 e7d6 e5f7 d6c7 g5c5
2697|Pq4|g5f4|8/8/2PK2p1/1b6/1P2pk2/8/5P2/8 w - -|c6c7 b5a6 d6c6 a6c8 b4b5 f4f3 b5b6 f3f2 b6b7 c8b7 c6b7 e4e3 c7c8q
2697|zD1|h6h5|8/8/5k2/3K1ppp/8/5P1P/6P1/8 w - -|h3h4 f5f4 d5e4 f6g6 e4e5 g5h4 e5f4 g6f6 f4e4
2697||g1f1|6k1/5ppp/8/2p1N3/P1P1pP2/1r2p2P/RP3nP1/3rRK2 b - -|d1e1 f1e1 f7f6 e1e2 f6e5
2697||h6h7|r2q3k/1p5P/5p2/2pnpb2/6N1/1PPP4/3Q4/2K3RR b - -|d8a5 d2b2 f5g4
2699|dq|e4c2|5bk1/2p1r2p/2P3p1/3pNp2/5P2/1p4PK/1BqQ3P/8 w - -|d2d5 g8g7 b2d4 c2e4 e5g4 e4d4 d5d4
2699|s|c3f6|4r1bk/p5Rp/2pp1B1q/5Q2/8/6P1/PP5P/6K1 b - -|e8e1 g1g2 g8d5 f5d5 e1e2 g2f1 h6f6
2699|s|g7g6|b7/3Nbp2/5pk1/1p1p1Np1/3P2Q1/6P1/5PKP/4q3 w - -|h2h4 e1e6 h4h5 g6h7 f5e7 e6g4 d7f6
2699||a4b4|3Q4/5p1p/4p1pk/1rP5/1q3P2/8/4N1KP/8 w - -|d8f8 h6h5 g2h3 b4f4 e2f4
2700|D1|c5b5|8/2p5/5ppp/1k1P4/p4PPP/P1K5/8/8 w - -|c3d4 c7c5 d5c6 b5c6 d4c4
2700|qD1|a7a5|8/5p2/4k3/p1p5/5KP1/2P5/1P6/8 w - -|g4g5 c5c4 f4e4 a5a4 e4f4
2700|qD6|d5c4|5k2/5pp1/p3p3/1p6/2q5/P1Q2PP1/1P4KP/8 w - -|c3c4 b5c4 f3f4 f8e7 g2f3 e7d6 f3e4
2700|q|e4c3|8/4k3/6p1/2PPp1p1/P5K1/2n1B3/8/8 w - -|d5d6 e7d7 a4a5 c3b5 a5a6
2700|v|b5b7|5r1k/pQ2Nppp/4q3/8/4P3/7P/6PK/7R b - -|e6d6 e4e5 d6e5 g2g3 e5e2 b7g2 e2e7
2701|MasU|e8f7|r5kr/pp3bp1/3qp2p/8/2R5/4PQ2/PP4PP/5RK1 w - -|f3f7 g8h7 f7g7 h7g7 c4g4 g7h7 f1f7
2701|f|h3e6|r2k1r2/2q1p3/b3B3/p2Pp1PQ/4P3/2p2P2/P1P5/1NKR3R b - -|c7b6 b1c3 b6e3 d1d2 e3c3
2701|kdcq|e5e6|8/3r4/3qk2p/6p1/2P2p2/1Q2p2P/5PP1/5BK1 w - -|c4c5 d6d5 f1c4 e3e2 b3c3 e6e7 c4d5
2702|2rs|f2f4|r3r1k1/ppp1nppp/3q4/3Pn3/2P2P2/P1Q5/1B4PP/R3KB1R b KQ -|e7d5 c4d5 e5d3 e1d2 d3b2
2702||f1e1|6k1/6Pp/n1p5/3pB3/3N4/p1P1P3/1b1r1PPP/1R2K3 b - -|a3a2 b1a1 b2c3 d4c6 c3e5 c6e5 d2b2 a1a2 b2a2
2703|3|a4a6|1k6/p4R2/r2PK3/8/8/1p3P2/8/8 w - -|e6e7 a6a2 f7f8 b8b7 d6d7
2703|D|b2h8|1k1r3B/pb2pp1p/1p4p1/3n2q1/1PB5/1Q2P3/5PPP/R4RK1 b - -|d5f4 h8e5 d8d6 c4d5 b7d5 b3d5 f4d5
2703|D|d3f5|rn3rk1/pp3p1p/1qp3pB/4PB2/5Q2/b1P2N2/P1PK2PP/3R3R b - -|b6f2 d2d3 b8a6
2703|fqs|a8d8|3rk2r/pp3p1p/2nQb1p1/1q2p1N1/1P6/P3P3/5PPP/R3K2R w KQk -|g5e4 d8d6 e4d6 e8e7 d6b5
2703|mdcP|d6d7|rk1r4/1p1q4/8/4P3/8/p4PQ1/7P/2R4K w - -|e5e6 d7d6 e6e7 b8a7 e7e8q d6g3 e8e3 a7b8 h2g3
2703||f3e5|2b5/2p2kp1/p1n1r1qp/4N3/2Q5/4B2P/P4PP1/2R3K1 b - -|c6e5 c4c7 c8d7 e3f4 g6f5
2704|D|d7f8|5NR1/8/8/5kp1/2Bb1p2/3P4/7r/5K2 b - -|f4f3 g8g5 f5f6
2704|c|c8f5|r4rk1/1p6/p1n4p/4pqb1/8/1NPR4/P1P2PQ1/1K5R w - -|h1h6 g8f7 h6h5
2705|Mas|b7g7|r3r2k/p5Rp/2p1b1pN/8/2P2B2/6Pq/P4P1P/2QB2K1 b - -|h3f1 g1f1 e6h3 f1g1 e8e1
2705|cs|d3f2|r2k3r/pp2b2p/b3pNp1/4P1B1/P2pQ3/8/1q3nPP/3R1R1K w - -|f1f2 b2f2 g5e3
2705|cs|f6e4|r2q1rk1/1p1bbppp/p2pp3/5PB1/3Nn3/1PN5/1PP3PP/R2Q1R1K w - -|g5e7 e4c3 d1g4 d8e7 f5f6 e7f6 f1f6
2705|d|g5f5|r6k/ppp4r/5P2/5R2/2N2p1b/2P2P2/PP5K/3R4 b - -|h4f6 h2g1 a8g8
2705|s|g1h2|6k1/3qppbp/1B1p2p1/3P4/1R1pP3/1P1Q1P1P/2P3PK/r7 b - -|g7e5 g2g3 e5g3 h2g3 a1h1 d3f1 h1f1
2706|fr|d2d3|6k1/pp3pp1/3p3p/4r3/4P1n1/3Q1Nqb/PPR3B1/4R2K b - -|h3g2 c2g2 g4f2 h1g1 g3g2 g1g2 f2d3 e1e3 d3f4 g2g3 f4h5
2706|k|g2f2|2k4r/4bp2/p2p4/1P1Pp1q1/5p1n/2P2BP1/1PN2K2/R3Q1R1 b - -|h4f3 f2f3 h8h2
2706|zq1|b2b4|8/6p1/5p1p/ppk1pP2/1Pp1P3/P1P3P1/2K3P1/8 b - b3|c4b3 c2b3 h6h5 g3g4 h5h4 b3c2 c5c4
2706||c5d4|1r4k1/p1pq1pbp/6p1/3P4/2QBp3/1P3bP1/P2R1P1P/2R3K1 b - -|g7d4 d2d4 b8b4 c4c7 d7c7 c1c7 b4d4
2707|vcf|g4g3|1k1r3r/1pq5/8/pRpp1Q2/7p/2PN1pp1/5P1b/1R5K w - -|b5b7 c7b7 d3c5 g3g2 h1h2 g2g1q h2g1
2708|c|f7f8|r1b1Rrk1/ppp3pp/8/2b3B1/6n1/2p2Q2/PPP3PP/7K w - -|e8f8 c5f8 f3d5 g8h8 d5d8 h7h6 d8f8 h8h7 g5c1
2708|s|b7d5|3q3k/5Q2/p4b1p/3bp3/7P/2r5/P4P2/1K1R2R1 w - -|d1d5 d8b6 d5b5 b6b5 b1a1
2708|vfs|e3c5|5rk1/1p1r1qbp/1Rp1n1p1/Q1B1p3/P1P1P3/5PP1/2P1N2P/5R1K b - -|d7d1 f1d1 f7f3 h1g1 e6g5
2708|xdc|c8c4|4r1k1/5pp1/p3p2p/1p1pP3/2r2P2/PqP1B1RP/1P1Q2P1/6K1 w - -|f4f5 e6f5 e3h6 g7g6 d2d5 c4c3 d5b3 c3b3 g3b3
2710|cr|f1f3|1k5r/pp6/1b4p1/3p1pqr/PP6/2PQ1RPP/6B1/4R2K b - -|g5g4 d3f1 h5h3 g2h3 h8h3
2710|c|b7b6|2kr3r/p2qp2p/Pppp1np1/8/3b1P2/1QN3Pb/1PP3BP/R1B1R2K w - -|g2h3 d7h3 b3a4 c8d7 a4d4
2710|qD|h2h8|7R/8/8/8/3p4/1pkn4/8/1K6 b - -|d3e5 h8h1 b3b2 h1h2 e5c4
2710|q|e2d1|8/6p1/1p5p/2b5/2Pk4/4pP1P/6P1/3KR3 b - -|c5b4 e1e2 b4d2 c4c5 d4c5
2711|D|e5e4|1r6/3P4/6p1/7p/4k3/3N3P/4K1P1/8 w - -|d3c5 e4f4 e2f2 f4e5 c5b7
2711|kqr|c8e6|r2qr2k/p3p1bn/1p1pb1p1/n7/4P1QR/2N1B2P/PPP3P1/R5K1 w - -|g4g6 e6g8 h4g4 g7f6 e3h6 g8f7 h6g7 h8g8 g6h6
2711|vq3|f6f8|5r2/8/P7/8/7p/1P5k/6p1/R5K1 w - -|b3b4 h3g3 a1a3 g3g4 g1g2
2711||f6f7|2r1r3/1p3k1p/3q2p1/R4b2/4Q1N1/1P2B2P/5PP1/6K1 w - -|g4h6 f7f8 a5f5 g6f5 e4f5
2712|D|f8g8|r5rk/4Qp1p/2p5/p4R2/4p3/7P/q5P1/5R1K w - -|e7f6 g8g7 f5g5 a8g8 f1d1
2712|gdD|c7c5|r2q1rk1/1p2n2p/p2p1pp1/2pP4/2BQ2P1/PPB2P2/7P/K6R w - c6|d5c6 d6d5 c6b7 a8b8 c4a6 d8d6 d4a4
2712||g3g7|1k3r2/1pp3Q1/8/p6P/2B5/3P1p2/3q1P2/5RK1 b - -|f8f5 g7h8 b8a7 h8d4 c7c5 d4e3 d2c3
2713|6|d3g3|8/1p3pk1/7p/pP2q1p1/P1P5/6QP/6PK/8 b - -|g7f6 c4c5 f6e6 g3e5 e6e5
2713|fD|d6c7|8/2k1r3/8/R7/P4p1P/5K2/8/2b5 w - -|a5c5 c7d6 c5c1 e7h7 c1h1
2713|mkcs|c7a5|5r2/pp4kp/2p3pN/q2b4/3Pp1P1/4P2Q/PPP3K1/7R w - -|h6f5 f8f5 h3h6 g7f6 g4f5
2713||c3e4|r4r1k/ppp3p1/2nb2qp/3Q1n2/4N3/4PN2/PPP2PPP/R1B2RK1 b - -|f5e7 d5d3 c6b4 d3c4 b7b5 c4e2 g6e4
2714|c|a8b8|1r1q2k1/2Rprpp1/p2Q2np/1p1B1b2/8/6B1/P4PPP/2R3K1 w - -|c7c5 b8b6 c5c8 d8c8 c1c8 g8h7 d6b4
2714|q|d3b2|8/p6p/1p3B2/5p2/7K/Pk3P2/1n4P1/8 w - -|f6b2 b3b2 f3f4 b6b5 g2g4
2714||h2h4|Q7/b1p2kpp/3Pb1r1/p1P1p2q/7P/5pP1/PPP2P2/R1B2RK1 b - -|a7c5 c1e3 c5e3 f2e3 g6g3
2715|D|e3e4|8/8/5p2/p1k3p1/R3K1P1/2b5/8/8 b - -|c5b5 a4a2 b5c4 a2h2 a5a4
2715|d|c5c4|2r2rk1/1Q3pbp/6p1/4p3/2pqP3/6P1/4BR1P/5R1K w - -|f2f7 g7h6 e2g4 c8d8 g4e6 f8f7 f1f7 d4d1 f7f1
2715|gq|b8b6|3q3r/6kp/Rr2p1p1/1n1p2P1/1P5Q/3P4/1P4PP/5RK1 w - -|h4f4 h8e8 f4f6 g7g8 f6d8 e8d8 a6b6
2715|vPq4|h3g2|8/pKP1k1p1/7p/8/8/P7/6bP/8 w - -|b7a7 g2h3 a7b7 h3d7 a3a4 d7a4 c7c8q
2716|fqrs|a7b6|1k1r1b1r/1b2qpp1/1p1p3p/1Q6/4Pn2/3B1N2/1P3PPP/2R1R1K1 w - -|f3d4 f4d3 d4c6 b7c6 c1c6 d8c8 c6b6
2716|f|f3g2|8/pp5p/4k3/1q3p2/4p1n1/2P1B2Q/PP4KP/R7 b - -|b5b2 g2g3 b2a1
2716|q3|e8d7|8/p2k1pp1/3Pp2p/rp6/4P3/r7/P1R1R1PP/6K1 w - -|e2d2 a3a2 c2a2 a5a2 d2a2
2716|q|c2c1|r4rkn/5p1p/p1n3pQ/1p1N1q1P/3P4/5N2/PP3PP1/2KR3R b - -|f8c8 c1d2 f5d5 h5g6 h8g6
2717|D5|d2b1|8/8/8/p4p2/P5pp/2kpK1P1/6P1/1N6 b - -|c3c2 b1a3 c2c1 a3c4 h4h3 g2h3 g4h3
2717|afs6|h5h4|8/5p2/3q2pk/P7/7p/2Q1P3/4KP2/8 w - -|c3h8 h6g5 h8e5 d6e5 f2f4 g5f5 f4e5
2717|cr|a8a4|7r/2pqbppp/1k1p1n2/4pP2/r2PP3/5R2/1PP3PP/R2Q2K1 w - -|f3b3 b6a7 b3b4 h8b8 a1a4 d7a4 b4a4
2717|c|h4h3|2k4r/1p3bR1/p1n2p2/2N1p3/4P3/1PQP3p/P1P2P1q/2K5 w - -|c5b7 h2g1 g7g1
2717|qD|e6e5|8/pp6/5Rr1/3pk2K/4b2P/6P1/PP6/8 w - -|f6g6 d5d4 g6g5 e5f6 g5g8 e4f3 g3g4
2718|acs|g5h4|3r1rk1/1p3ppp/p1p2n2/P1P5/1P2Pb1q/2Q4P/1B2BP2/3R2RK w - -|g1g7 g8g7 d1g1 g7h6 g1g4
2718|q|f2d4|rk2q2r/p1p5/1p2pR2/6p1/1PPQB1n1/6P1/P1P3P1/R5K1 b - -|e8h5 g1f1 e6e5
2719|acfs|a5b3|r4rk1/6pp/1p1N4/4B3/1P3P2/PN1q4/K6P/2R2R2 b - -|d3e2 e5b2 a8a3 a2a3 f8a8 b3a5 e2d3 b2c3 d3d6
2719|qD3|f4h4|8/8/3r4/1kp4P/7R/3p1P2/3K4/8 b - -|c5c4 h4h1 b5b4 h1b1 b4c5 d2c3 d6a6 b1b8 a6a3
2721|Mcs|g8g7|r2b3k/pp1b1Qrp/2q2n2/5pB1/2Bp1P2/8/PPP1R1PP/4R2K w - -|g5f6 d8f6 e2e8 a8e8 e1e8 d7e8 f7f8 g7g8 f8g8
2721|Ms|f8e7|r1b4Q/4k3/p2p1N2/2p2P2/5Pp1/1PP5/6PK/q7 w - -|h8e8 e7f6 e8f8
2721|s|d1d6|2b1k2r/5pb1/2pR1npp/4n3/4P1PP/2Q1BP2/rPP1N3/qNK2B1R b k -|f6e4 f3e4 a2b2 c3b2 e5d3
2721||a1a3|2r3k1/2q1bppp/1p1p4/1P1Pp2b/P1r1P3/R1BQ3P/2R2PP1/1B4K1 b - -|h5g6 b1a2 c4e4
2721||a6e6|8/3r1kpp/4R3/1p1nK2P/5PP1/8/P2B4/8 b - -|d5f6 e6d6 f6g4 e5d5 g4f6
2722|Pq7|a2b1|1r6/6k1/4p1p1/3pP3/6p1/p1P1P1P1/1pK5/1Q6 b - -|g6g5 b1f1 b2b1q f1b1 b8b1 c2b1 g7g6 b1a2 g6f5
2722|s|d1d8|r2R4/1pp1pk1p/4q3/p5B1/4pPP1/P1b5/1PP1Q3/2K2R2 b - -|e6a2 b2c3 a2a1 c1d2 a8d8 d2e3 a1c3
2723|D|e2d1|5rk1/2p2ppp/p1R5/3Pp3/4Pq1P/2P3P1/3p1P2/Q2b2K1 w - -|g3f4 d1e2 d5d6 d2d1q a1d1 e2d1 d6c7 d1g4 f4f5
2723|D|g8h7|8/5p1k/4pPp1/3pQ3/3P4/6K1/3r3n/8 w - -|e5f4 g6g5 f4g5 h2f1 g3f3
2723|zD5|e5c6|8/5k2/1pn4P/5KP1/1P6/8/8/8 w - -|g5g6 f7g8 f5e6 c6d4 e6f6
2723||f7f5|r1b1k2r/1p1p2pp/p3p3/4Pp2/2NnQ3/8/Pq3PPP/R4RK1 w kq f6|e4h4 d4e2 g1h1 b2d4 c4d6 d4d6 e5d6
2724|frs|g4g5|r3k2r/1bp3b1/pp2pq1n/6P1/2B5/P1N3Pp/1PPBQ3/3RR1K1 b kq -|f6d4 d2e3 d4e3 e2e3 h3h2 g1f2 h6g4 f2e2 g4e3
2724|fs|e8h8|r6r/pp3pk1/6p1/q3nb2/2B2Q2/8/PP2NPP1/3R1K1R w - -|h1h8 a8h8 d1d5 h8h1 e2g1 e5c4 f4d4 g7h7 d5a5
2724|s|f5h3|r2q4/ppp2kpp/3b1n2/3P4/2PP4/1B5b/PP3PPn/RNB1Q1K1 w - -|c4c5 d8d7 e1e6 h3e6 d5e6
2724||c7c6|rnb1k1nr/pp3ppp/2p1p3/1B6/8/5Q2/q2B2PP/3RK1NR w Kkq -|f3c3 g8e7 b5c4 a2a4 d1a1
2725|cqD|c6b4|8/2R3pk/7p/4pP2/1nPpP2P/2rP4/2b5/5BK1 w - -|f5f6 c3a3 f1h3 h7g6 f6g7 a3a8 h3e6
2725|c|d4d3|1k1r4/1bp2RQ1/p7/4R2p/B7/P2p4/KPP5/2q4r w - -|f7c7 b8a8 e5a5 c1b1 a2b3 d8b8 a4b5
2725|d|e1e6|r5k1/7p/2b1R1p1/pNp2n2/Pp4q1/1P1P2P1/1QP2P1P/R5K1 b - -|f5g3 h2g3 g4e6
2725||c3f6|1k2r3/1p5p/p1p2Q2/8/1P2pq2/P2r4/1B1P3P/2RR2K1 b - -|f4g4 g1h1 e4e3
2726|zqD1|f2f3|8/4k2p/p3p1p1/1p1pK3/1P1P1P1P/P4P2/8/8 b - -|h7h6 f4f5 g6f5 h4h5 f5f4 e5f4 e7f6
2727|7|h4g3|8/1p6/1r4P1/8/p7/Pkp3Q1/3p4/3K4 b - -|b6e6 g6g7 b3b2 g3g1 e6e1
2727|c3|g3g4|8/8/1r2p3/5pp1/6P1/1P2RK1P/2k5/8 b - -|b6b3 f3f2 b3e3 f2e3 f5g4
2727|dP|b5a3|8/8/8/7p/p7/N4PP1/Rp3kPK/6r1 b - -|g1g2 h2h3 f2g1 h3h4 g2h2 h4g5 b2b1q a3b1 h2a2
2727||c3e4|2k4r/ppp2ppp/3rp3/4n2q/4N1n1/3P1NP1/PPP1BP2/R2Q1RK1 b - -|e5f3 g1g2 h5h2 g2f3 d6d5
2728|D|h8g7|8/p1k3Q1/4pNp1/3pPpP1/P2P1P2/3R2K1/1qr5/8 b - -|c7b6 f6d5 b6a6 d5e3 c2h2
2728||g6f4|r4rk1/pp3pp1/2pbpn2/6B1/1P1q1nPp/1QNP3P/P3P1B1/1R3R1K w - -|e2e3 d4e3 f1f3 e3d4 g5f4 d6f4 c3e2 d4e5 e2f4
2729|4|g7h8|7k/7P/3p4/p1p1bK2/P1P1Bp2/1P6/8/8 w - -|b3b4 c5b4 c4c5 e5d4 c5c6 d4b6 f5f4
2729|vf|a5a4|2r2r2/3q3k/6pb/1p2pn2/p2pN1Q1/1B1P4/PPP2PP1/1K5R w - -|e4g5 h7g7 g5e6 g7f6 h1h6
2730|fs|b5d4|3r2k1/pp4pp/4b3/b1Rnqp2/3Np3/P7/BP3PPP/3Q1K1R b - -|a5b6 d4e6 d5e3 f1e2 e5b2 c5c2 b2b5 a2c4 e3c4
2730|g|c8c1|r5k1/1p1b1p2/pq2pP1p/3p1n1Q/P5P1/3B4/1P3P1P/2r2RK1 w - -|d3f5 e6f5 h5h6 b6f6 h6f6 c1f1 g1f1
2730|pq|g6h5|r3kb2/1pp2pp1/p1n1pn2/6Bb/2BPP2q/2N2Q1N/PP3P2/R3K3 w Qq -|f3h1 h4g4 c4e2 c6d4 e2g4
2730|zq1|g2g3|8/5p2/p7/1p1k2pp/3P4/PP2K1PP/8/8 b - -|f7f5 h3h4 g5h4 g3h4 a6a5 e3f4 d5d4 f4f5 d4c3
2731|c|e4g5|5rk1/pp1b2pp/3P4/6N1/3b2P1/7P/Pq3PQ1/2R2RK1 b - -|f8f2 g2d5 g8h8 f1f2 b2f2 g1h1 d7c6 d5c6 b7c6
2731|f|f1f5|r6k/pp2q1bP/3p1p2/3PrR1Q/1PPp2P1/7P/P7/R1BN3K b - -|e5e1 h1g2 e1d1 g4g5 e7e1 h5d1 e1d1
2731||g8h8|rn3r1k/2q1bppp/b3p3/2p1P3/pp3P2/3BBN2/PPP1Q2P/2KR2R1 w - -|g1g7 a6d3 c2d3
2732|D1|h5h4|8/8/6p1/p7/5K1k/P7/1P6/8 w - -|b2b4 g6g5 f4e3 a5b4 a3b4
2732|D|c5e3|r3k2r/5pp1/4p3/p2pP1N1/P4P1p/2P1q2P/6PK/1R3Q2 w kq -|f1b5 e8f8 b5b7 e3f4 h2g1
2732|df|f1e1|4r3/1pk2ppp/p2p4/2bb1q2/2N1nP2/N4BP1/PPP3QP/3RR2K b - -|e4f2 g2f2 e8e1 d1e1 c5f2
2732|qDs1|e5f4|8/7p/p5p1/1p1p2P1/1P3k1P/P1PK4/8/8 w - -|d3d4 f4g4 d4d5 g4h4 c3c4 b5c4 d5d4 h4g5 a3a4 g5f6 b4b5 a6b5 a4a5
2732||h8h7|8/6kr/p7/5pp1/PP1Kp3/8/8/7R w - -|h1h7 g7h7 d4e3
2733|q|e3d4|4r1k1/2R3p1/4p3/p4p2/r2Qp3/1R4PK/8/8 b - -|a4d4 b3b7 g8h7 c7g7 h7h6 b7f7 e8h8 g3g4 e4e3
2733|q|f3e1|8/4qkpp/5b2/Qpp2P2/8/P1P5/1P2pKPP/4N3 b - -|f6g5 g2g3 g5d2 a5b5 e7e3
2733||d6c6|7r/1Q5p/2r5/3kp1R1/8/2P1P3/PPq4P/K7 w - -|b7b5 c6c5 b5d7 d5c4 g5g4 e5e4 b2b3
2734|ac|d8e8|r3qr1k/4b1p1/p1b2n1p/2p1pB2/2p4R/P1P1B2P/2Q3PN/3R2K1 w - -|e3h6 f6h5 h6g7 h8g7 h4g4 g7h8 f5g6
2735|zq1|d3c3|8/5p2/p7/1k2pp1p/7P/P1K1PP2/5P2/8 b - -|b5a4 c3b2 e5e4 f3f4 a6a5 b2a2 a4b5
2736|ars|d8c7|5b1r/1bk3p1/p3PpQp/q1p4P/5N2/1p2P3/4BPP1/1K1R4 w - -|d1d7 c7b8 d7b7 b8b7 e2f3 b7b6 f4d5 b6a7 g6f7 f8e7 f7e7
2736|q|a8e8|4r2k/4qrp1/2pb1pQ1/p6N/2pP2R1/4B2P/PP3P2/2K5 w - -|g4h4 h8g8 h5g3 e7e3 f2e3
2736||f7f5|r5r1/7k/p3b1p1/1ppqPpB1/5Q2/7P/PPP2P1K/R7 w - f6|f4h4 h7g7 g5h6 g7f7 h4f6 f7e8 a1d1
2737|1|d4e5|8/8/6pp/4Kp2/1k2p2P/2p1P1P1/2P2P2/8 b - -|b4a3 g3g4 h6h5 g4f5 g6f5
2737|d|a3c5|1r2k2r/1b3pp1/p3p3/2Bpq1P1/P3P1Q1/2PP4/5PK1/1R3R2 b k -|d5e4 g4g3 e4d3 f2f3 b7f3
2737|f|d5c3|r1bq3k/pp4pB/5r1p/4p3/1n1bQ2N/2n5/PP1B2PP/R4R1K w - -|b2c3 d4f2 h4f3
2737|f|g1g2|rn4k1/p1pp2pp/1p2pr2/7q/3P1Pp1/2PB3N/PP1N1PK1/R2QR3 b - -|h5h3 g2g1 g4g3
2738|Ds|g8f8|3rrk2/ppq2p2/5PR1/2p4p/8/2P1bN1n/PPQ5/2R2B1K w - -|g6h6 h3f2 h1g2 e3h6 c2h7
2738||b5b4|8/7p/p5p1/5rk1/Ppp1R3/2B2P2/1PK1R1P1/5q2 w - -|c3d2 g5f6 e4e7 f1e2 e7e2
2738||e3g5|r4rk1/3nb1p1/p1qpp3/3b2B1/N5Q1/5P2/PPP1B3/2KR3R b - -|d7e5 g4h5 e7g5 h5g5 c6a4
2739|6|f7f6|8/pp4p1/2p2k1p/2Pq1P2/3PQKP1/4P3/8/8 w - -|e4e8 g7g5 f4g3 f6g7 e8g6
2739|adfs|a5a4|1r4k1/p4ppp/b7/5N2/q2p2R1/2b4B/2P2PPP/3Q2K1 w - -|g4g7 g8f8 g7g8 f8g8 d1g4 g8f8 g4g7 f8e8 g7e5 e8d7 f5d4
2739|qD|g2g4|8/6K1/4p3/6B1/6P1/1kpn4/5P2/8 b - -|d3f2 g7f7 e6e5 f7e6 f2g4 e6f5 g4h2
2739|z1|g2g4|8/6pp/4pp2/1k6/p2P1PP1/P1K4P/8/8 b - -|g7g5 f4g5 f6g5 c3d3 b5c6 d3c4 c6d6 c4b4 d6d5
2741|c|c4e4|r2q1r1k/bp4pp/8/p3n3/P3Q3/N1P5/1P3PPP/R1B2RK1 b - -|f8f2 c1e3 f2e2 a3c2 d8d2
2741|zq1|h2h4|8/7p/p3kpp1/1p6/1Pp1P2P/P1P2KP1/8/8 b - -|e6e5 g3g4 h7h6 f3e3 h6h5 g4h5 g6h5 e3f3 f6f5 e4f5 e5f5
2741||a5b5|rn3r1k/p3p2p/4Q1p1/1qpP4/3b4/4B3/PP3PP1/R2K3R w - -|e3d4 c5d4 e6e7 b5d3 d1e1
2741||b4c6|5r2/pp2kpp1/2n1pnp1/q1Np2N1/3P4/P5QP/1P3P2/1K5R w - -|c5b7 a5b6 g3d6 e7e8 h1c1
2742|1|g6f5|8/p2k1p2/3p4/P2K1p2/4P2p/7P/6P1/8 w - -|e4e5 d6e5 d5e5 d7c6 e5f5
2742|qs|a5a4|r6r/p3R1pp/b1p2n2/2Bn4/k3N3/6P1/2pQ1P1P/q4BK1 w - -|d2c2 a4a5 e4d2 a6f1 d2b3
2742|zq1|e6e5|8/6p1/3k3p/p3p3/Pp2K2P/1PpP2P1/2P5/8 w - -|h4h5 d6e6 g3g4 e6d6 d3d4 e5d4 e4d4
2743|D|e4g5|3b4/6P1/4K3/6n1/3k4/3p4/8/3B4 w - -|e6f5 g5f7 f5g6 f7e5 g6h6
2743|Prs|e2d1|8/1Q3pkp/8/5p2/P1p2P2/3p4/P1q3PP/3BK3 b - -|c4c3 d1c2 d3c2 b7d7 c2c1q d7d1 c1e3 e1f1 e3f4
2744|D|g7d4|5k2/2r1p3/p2qB1pr/7p/Np1b2n1/1P4P1/PB3P1P/1Q2R1K1 w - -|b1e4 d4f2 g1f1
2745|ds|f6e8|r3n3/5pk1/2p3p1/p3p1Np/4P3/5RQP/2rq1PPK/8 w - -|f3f7 g7g8 g3b3 d2g5 f7f5
2745|q|e4g4|5b1k/1p6/8/4P2q/p5Q1/4NK2/6P1/8 b - -|h5g4 f3g4 b7b5 g4f3 b5b4 e3c4 b4b3
2745||e1e2|2r5/pp1kb2p/1q2p1p1/3p4/6Q1/1P5P/PBPPRrP1/2KR4 b - -|b6c6 c2c3 h7h5 g4e6 c6e6
2745||e3d3|2r2bk1/1b6/4p3/p2qBp1P/B2P1Pn1/2PQ2P1/3K4/R4R2 b - -|g4e5 d4e5 d5g2
2747|Dr1|e3d3|8/8/8/2pkp3/pp6/P2K4/1PP2P2/8 b - -|c5c4 d3d2 c4c3 d2c1 d5c4 a3b4 c4b4 f2f3 b4c4
2747|D|b2a1|kn1Qb2r/p4p2/4pPp1/4P1Pp/8/1R2B2P/2P1P3/q2K4 w - -|d1d2 a1e5 b3a3 e8a4 d8h8
2747|D|c3d4|8/R4pbk/6pp/4Nb2/3Q1P2/6P1/1KP4q/1R6 b - -|h2c2 b2a3 f5e6
2747|a|d4e5|r2q1rk1/7p/1p2p1p1/1N2Qp2/2P1bP2/1P1pP3/6PP/3R1RK1 b - -|a8a2 f1f2 a2f2 g1f2 d8h4 f2g1 e4g2
2747||c4d5|r3k3/1pp2R1p/2n1p3/p2BN3/Pb1PN2q/1Q1KP3/1P1B1P1P/r7 b q -|c6e5 d4e5 e8f7
2748|D|d1d6|8/8/3Rbp2/4p1k1/2p4p/2P2P1P/2r1N1P1/5K2 b - -|e6f5 f3f4 g5g6 f4e5 f5d3
2749|Dr|d4f5|6k1/1b3pp1/1p1b4/3p1N1p/1P2r2P/3QB1q1/4P1B1/2R3K1 b - -|g3h2 g1f1 e4f4 e3f2 d5d4
2749|d|h1g2|5rk1/pp4p1/2r1pp2/3p4/5Q2/P2BR3/KPP2Pq1/8 w - -|f4h4 f6f5 e3g3 g2f2 g3g7 g8g7 h4f2
2749||d7e5|2r2rk1/5pb1/3Pp1p1/pq2n2p/5B1P/4N1Q1/P1R3P1/3R3K w - -|a2a4 b5a4 c2c8 f8c8 f4e5
2749||f2f3|r2q2k1/pbp3p1/1p5p/3n1p2/1PNPpb2/P4P1P/2QB4/RB3RK1 b - -|d8g5 g1h1 e4f3 d2f4 d5f4
2755|eqh|c8c6|8/5pk1/R1r5/2P2P1P/3p2p1/8/2K2b2/8 w - -|a6c6 g4g3 f5f6 g7h6 c6c8 g3g2 c8h8 h6g5 h8g8 g5f4 g8g2
2766|Mr|f8g7|r1b4R/pp4k1/2np1N1R/4p1p1/4P3/P4P2/1PP3q1/1K6 w - -|f6h5 g7f7 h6h7 f7e6 h8e8 c6e7 h7e7
2774|mfs|d4e5|3qr2k/p2n1R1p/1p2Q1pB/4b3/8/2r5/P5PP/R6K w - -|f7d7 c3c8 e6e5 e8e5 h6g7 h8g8 d7d8 c8d8 g7e5
2780|zD1|g2f2|8/5p1p/8/5p1k/7P/5PP1/5K2/8 b - -|f5f4 f2g2 h5g6 g3g4 g6f6
2790|cqDrs|d2f3|r7/p3k1pp/3bp3/1Pp5/Q2n1q2/5N1P/PP3PP1/R2KR3 b - -|a8d8 f3d4 d6e5 a4a7 e7f6 e1e2 d8d4 d1e1 f4h2
2795|Mr|g6h5|7r/pp3p1k/1q3P2/3pp2p/7Q/1r5P/6PK/6R1 w - -|h4h5 h7g8 h5g4 g8f8 g4c8 b6d8 c8d8
2799|q1|f2e3|8/1p5p/p2k1p2/4pp2/2P2P2/1P2K3/P5PP/8 b - -|d6c5 a2a3 e5e4 e3d2 c5d4
2807|7|g6h7|8/4RRpk/7p/5P2/1p6/2q3PK/8/8 w - -|f7g7 h7h8 f5f6 c3f6 g7f7
2862|2|g2g3|3r2k1/pQ3pp1/2p3q1/2N3r1/1P5p/2P3PP/P4P2/4RRK1 b - -|h4g3 b7e7 g3f2 g1h1 d8d2 f1f2 d2f2
2915|i|g2h3|3kr3/pp3p2/8/8/5B2/5PPK/P1q4P/1R3Q2 b - -|e8h8 h3g4 c2c8 g4g5 c8c5 g5f6 c5c6 f6e5 h8h5 e5d4 h5d5 d4e3 c6c5 e3e2 c5c2 e2e1 c2b1
2953|qD3|c6c5|8/5k2/1r3P2/1pp1K3/8/P5R1/8/8 w - -|g3g7 f7f8 g7a7 b5b4 e5f5 b4b3 f5g6
2981|ic|f5d4|r1bq1r1k/pppn3p/6p1/7P/2BnQ3/2N5/PPP2P2/2K3NR w - -|h5g6 d7f6 c3d5 c8e6 e4d4`;
if (typeof module !== 'undefined' && module.exports) module.exports = LZ_BRUT;
