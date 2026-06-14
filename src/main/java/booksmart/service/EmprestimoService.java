package booksmart.service;

import booksmart.model.Emprestimo;
import booksmart.repository.EmprestimoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmprestimoService {

    private final EmprestimoRepository repository;

    public EmprestimoService(EmprestimoRepository repository) {
        this.repository = repository;
    }

    public List<Emprestimo> listar() {
        return repository.findAll();
    }

    public Emprestimo salvar(Emprestimo emprestimo) {
        return repository.save(emprestimo);
    }

    public void excluir(Long id) {
        repository.deleteById(id);
    }

    public Emprestimo buscarPorId(Long id) {
        return repository.findById(id).orElse(null);
    }
}