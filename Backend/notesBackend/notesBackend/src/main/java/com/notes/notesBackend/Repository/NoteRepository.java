package com.notes.notesBackend.Repository;
import com.notes.notesBackend.Entity.Notes;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NoteRepository extends JpaRepository<Notes,Long> {
}
