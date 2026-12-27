const ICONE: &[u8] = include_bytes!("../../../assets/app.ico");

fn curto(posicao: usize) -> usize {
    usize::from(u16::from_le_bytes([ICONE[posicao], ICONE[posicao + 1]]))
}

fn longo(posicao: usize) -> usize {
    curto(posicao) | curto(posicao + 2) << 16
}

#[test]
fn icone_tem_desenho_proprio_em_cada_tamanho() {
    assert_eq!((curto(0), curto(2)), (0, 1), "cabeçalho de ícone");
    let mut fim = 6 + 16 * curto(4);
    let tamanhos: Vec<usize> = (0..curto(4))
        .map(|indice| {
            let entrada = 6 + 16 * indice;
            assert_eq!(curto(entrada + 6), 32, "cores com transparência");
            assert_eq!(longo(entrada + 12), fim, "imagens em sequência");
            fim += longo(entrada + 8);
            match ICONE[entrada] {
                0 => 256,
                lado => usize::from(lado),
            }
        })
        .collect();
    assert_eq!(tamanhos, [16, 20, 24, 32, 40, 48, 64, 128, 256]);
    assert_eq!(fim, ICONE.len(), "arquivo inteiro");
}
