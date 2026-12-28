/* Respostas das pretas na abertura (Siciliana Najdorf). Chave: lances em SAN desde o início. */
export const BOOK = {
  'e4': 'c5',
  'e4 c5 Nf3': 'd6', 'e4 c5 Nf3 d6 d4': 'cxd4', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4': 'Nf6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3': 'a6',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5': 'e6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3': 'e5', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2': 'e5',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4': 'e6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 f3': 'e5', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 h3': 'e5',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 f4': 'e5', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 a4': 'e5', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 g3': 'e5',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3': 'Be6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nf3': 'Qc7',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3': 'Be7', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4': 'Be7',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 Bb3': 'b5',
  'e4 c5 Nf3 d6 Bb5+': 'Bd7', 'e4 c5 Nf3 d6 c3': 'Nf6', 'e4 c5 Nf3 d6 d4 cxd4 Qxd4': 'Nc6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3': 'e5',
  'e4 c5 Nc3': 'Nc6', 'e4 c5 c3': 'Nf6', 'e4 c5 d4': 'cxd4', 'e4 c5 d4 cxd4 c3': 'Nf6', 'e4 c5 f4': 'd5', 'e4 c5 Bc4': 'e6', 'e4 c5 b4': 'cxb4'
};
