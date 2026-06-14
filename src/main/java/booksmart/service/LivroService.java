package booksmart.service;

import booksmart.model.Livro;
import booksmart.repository.LivroRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LivroService {

    private final LivroRepository repository;

    public LivroService(LivroRepository repository) {
        this.repository = repository;
    }

    public List<Livro> listar() {
        return repository.findAll();
    }

    public Livro salvar(Livro livro) {
        return repository.save(livro);
    }

    public void excluir(Long id) {
        repository.deleteById(id);
    }

    public Livro buscarPorId(Long id) {
        return repository.findById(id).orElse(null);
    }
}